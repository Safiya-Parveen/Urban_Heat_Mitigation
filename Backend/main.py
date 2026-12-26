
import rasterio
import numpy as np
from pathlib import Path
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image
from io import BytesIO
from fastapi.responses import StreamingResponse

app = FastAPI(title="UrbanHeat AI API")


# ----------------------------------
# CORS CONFIGURATION
# ----------------------------------

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DATA_DIR = Path(__file__).parent / "data"

# Priority thresholds
LST_THRESHOLD = 37.31
NDVI_THRESHOLD = 0.4102


# ----------------------------------
# RASTER STATISTICS
# ----------------------------------

def get_raster_stats(filename):

    path = DATA_DIR / filename

    if not path.exists():
        raise FileNotFoundError(filename)

    with rasterio.open(path) as src:

        data = src.read(1, masked=True).astype("float64")
        valid_data = data.compressed()

        if valid_data.size == 0:
            raise ValueError("No valid pixels found")

        return {
            "width": src.width,
            "height": src.height,
            "crs": str(src.crs),
            "min": float(np.min(valid_data)),
            "max": float(np.max(valid_data)),
            "mean": float(np.mean(valid_data)),
            "valid_pixels": int(valid_data.size),
            "invalid_pixels": int(data.size - valid_data.size)
        }


# ----------------------------------
# MITIGATION RECOMMENDATION ENGINE
# ----------------------------------

def generate_recommendation(lst, ndvi):

    if lst > LST_THRESHOLD and ndvi < NDVI_THRESHOLD:
        return {
            "risk": "Potential Hotspot",
            "recommendation": "Increase tree cover, develop green spaces and explore cool roofs."
        }

    elif lst > LST_THRESHOLD and ndvi >= NDVI_THRESHOLD:
        return {
            "risk": "High Surface Temperature",
            "recommendation": "Investigate roof materials, shading and reflective surfaces."
        }

    elif lst <= LST_THRESHOLD and ndvi < NDVI_THRESHOLD:
        return {
            "risk": "Low Vegetation",
            "recommendation": "Improve urban greenery and preserve existing vegetation."
        }

    else:
        return {
            "risk": "Relatively Cooler and Greener",
            "recommendation": "Preserve existing vegetation and monitor temperature trends."
        }


# ----------------------------------
# MITIGATION PRIORITY SCORE
# ----------------------------------

def calculate_priority_score(lst, ndvi):

    score = 0

    if lst > LST_THRESHOLD:
        score += 50

    if ndvi < NDVI_THRESHOLD:
        score += 50

    if score == 100:
        priority = "High"

    elif score == 50:
        priority = "Moderate"

    else:
        priority = "Low"

    return {
        "priority_score": score,
        "priority_level": priority
    }


# ----------------------------------
# HOME ROUTE
# ----------------------------------

@app.get("/")
def home():

    return {
        "message": "Welcome to UrbanHeat AI!"
    }


# ----------------------------------
# SATELLITE STATISTICS API
# ----------------------------------

@app.get("/api/stats")
def get_all_stats():

    try:

        return {
            "NDVI": get_raster_stats("Bhubaneswar_NDVI.tif"),
            "LST": get_raster_stats("Bhubaneswar_LST.tif"),
            "Hotspots": get_raster_stats("Bhubaneswar_Hotspots.tif")
        }

    except (FileNotFoundError, ValueError) as error:

        raise HTTPException(
            status_code=500,
            detail=str(error)
        )


# ----------------------------------
# HOTSPOT ANALYSIS API
# ----------------------------------

@app.get("/api/hotspot-analysis")
def hotspot_analysis():

    return {
        "hotspot_area_km2": 85.7209,
        "valid_observation_area_km2": 696.4098,
        "hotspot_coverage_percent": 12.309,
        "mean_hotspot_lst_celsius": 38.7374,
        "mean_hotspot_ndvi": 0.3416
    }


# ----------------------------------
# CITY-LEVEL MITIGATION PRIORITY API
# ----------------------------------

@app.get("/api/city-priority")
def city_priority():

    lst_path = DATA_DIR / "Bhubaneswar_LST.tif"
    ndvi_path = DATA_DIR / "Bhubaneswar_NDVI.tif"

    if not lst_path.exists() or not ndvi_path.exists():
        raise HTTPException(
            status_code=404,
            detail="Required raster files not found"
        )

    with rasterio.open(lst_path) as lst_src, \
         rasterio.open(ndvi_path) as ndvi_src:

        if (
            lst_src.shape != ndvi_src.shape
            or lst_src.transform != ndvi_src.transform
            or lst_src.crs != ndvi_src.crs
        ):
            raise HTTPException(
                status_code=500,
                detail="LST and NDVI rasters are not aligned"
            )

        lst = lst_src.read(1, masked=True).astype("float64")
        ndvi = ndvi_src.read(1, masked=True).astype("float64")

        valid_mask = (
            ~np.ma.getmaskarray(lst)
            & ~np.ma.getmaskarray(ndvi)
            & np.isfinite(lst.data)
            & np.isfinite(ndvi.data)
        )

        if not np.any(valid_mask):
            raise HTTPException(
                status_code=404,
                detail="No valid overlapping pixels found"
            )

        lst_values = lst.data[valid_mask]
        ndvi_values = ndvi.data[valid_mask]

        high_lst = lst_values > LST_THRESHOLD
        low_ndvi = ndvi_values < NDVI_THRESHOLD

        scores = (
            high_lst.astype(np.uint8) * 50
            + low_ndvi.astype(np.uint8) * 50
        )

        total_pixels = int(scores.size)

        high_priority = int(np.sum(scores == 100))
        moderate_priority = int(np.sum(scores == 50))
        low_priority = int(np.sum(scores == 0))

        return {
            "total_valid_pixels": total_pixels,

            "high_priority": {
                "pixels": high_priority,
                "percentage": round(
                    high_priority / total_pixels * 100, 2
                )
            },

            "moderate_priority": {
                "pixels": moderate_priority,
                "percentage": round(
                    moderate_priority / total_pixels * 100, 2
                )
            },

            "low_priority": {
                "pixels": low_priority,
                "percentage": round(
                    low_priority / total_pixels * 100, 2
                )
            }
        }


# ----------------------------------
# HOTSPOT MAP API
# ----------------------------------

@app.get("/api/hotspot-map")
def get_hotspot_map():

    raster_path = DATA_DIR / "Bhubaneswar_Hotspots.tif"

    if not raster_path.exists():
        raise HTTPException(
            status_code=404,
            detail="Hotspot raster not found"
        )

    with rasterio.open(raster_path) as src:

        data = src.read(1, masked=True)
        bounds = src.bounds

        height, width = data.shape

        rgba = np.zeros(
            (height, width, 4),
            dtype=np.uint8
        )

        hotspot_pixels = (
            (data.data == 1) &
            (~np.ma.getmaskarray(data))
        )

        rgba[hotspot_pixels] = [255, 0, 0, 180]

        image = Image.fromarray(rgba, mode="RGBA")

        buffer = BytesIO()

        image.save(buffer, format="PNG")
        buffer.seek(0)

    return StreamingResponse(
        buffer,
        media_type="image/png",
        headers={
            "X-West": str(bounds.left),
            "X-South": str(bounds.bottom),
            "X-East": str(bounds.right),
            "X-North": str(bounds.top)
        }
    )


# ----------------------------------
# PRIORITY MAP API
# ----------------------------------

@app.get("/api/priority-map")
def get_priority_map():

    lst_path = DATA_DIR / "Bhubaneswar_LST.tif"
    ndvi_path = DATA_DIR / "Bhubaneswar_NDVI.tif"

    if not lst_path.exists() or not ndvi_path.exists():
        raise HTTPException(
            status_code=404,
            detail="Required raster files not found"
        )

    with rasterio.open(lst_path) as lst_src, \
         rasterio.open(ndvi_path) as ndvi_src:

        # Check raster alignment
        if (
            lst_src.shape != ndvi_src.shape
            or lst_src.transform != ndvi_src.transform
            or lst_src.crs != ndvi_src.crs
        ):
            raise HTTPException(
                status_code=500,
                detail="LST and NDVI rasters are not aligned"
            )

        lst = lst_src.read(1, masked=True).astype("float64")
        ndvi = ndvi_src.read(1, masked=True).astype("float64")

        # Find pixels valid in both rasters
        valid_mask = (
            ~np.ma.getmaskarray(lst)
            & ~np.ma.getmaskarray(ndvi)
            & np.isfinite(lst.data)
            & np.isfinite(ndvi.data)
        )

        if not np.any(valid_mask):
            raise HTTPException(
                status_code=404,
                detail="No valid overlapping pixels found"
            )

        # Create RGBA image
        height, width = lst.shape

        rgba = np.zeros(
            (height, width, 4),
            dtype=np.uint8
        )

        # Classify priority conditions
        high_priority = (
            (lst.data > LST_THRESHOLD)
            & (ndvi.data < NDVI_THRESHOLD)
            & valid_mask
        )

        moderate_priority = (
            (
                (lst.data > LST_THRESHOLD)
                ^ (ndvi.data < NDVI_THRESHOLD)
            )
            & valid_mask
        )

        low_priority = (
            (lst.data <= LST_THRESHOLD)
            & (ndvi.data >= NDVI_THRESHOLD)
            & valid_mask
        )

        # High priority = Red
        rgba[high_priority] = [239, 68, 68, 160]

        # Moderate priority = Orange
        rgba[moderate_priority] = [245, 158, 11, 145]

        # Low priority = Green
        rgba[low_priority] = [34, 197, 94, 110]

        # Convert array into PNG
        image = Image.fromarray(rgba, mode="RGBA")

        buffer = BytesIO()

        image.save(buffer, format="PNG")
        buffer.seek(0)

        bounds = lst_src.bounds

    return StreamingResponse(
        buffer,
        media_type="image/png",
        headers={
            "X-West": str(bounds.left),
            "X-South": str(bounds.bottom),
            "X-East": str(bounds.right),
            "X-North": str(bounds.top)
        }
    )


# ----------------------------------
# PIXEL INFORMATION API
# ----------------------------------

@app.get("/api/pixel-info")
def get_pixel_info(lat: float, lon: float):

    raster_files = {
        "LST": "Bhubaneswar_LST.tif",
        "NDVI": "Bhubaneswar_NDVI.tif",
        "Hotspots": "Bhubaneswar_Hotspots.tif"
    }

    pixel_data = {}
    pixel_row = None
    pixel_col = None

    for name, filename in raster_files.items():

        raster_path = DATA_DIR / filename

        if not raster_path.exists():
            raise HTTPException(
                status_code=404,
                detail=f"{name} raster not found"
            )

        with rasterio.open(raster_path) as src:

            row, col = src.index(lon, lat)

            if not (0 <= row < src.height and 0 <= col < src.width):
                raise HTTPException(
                    status_code=400,
                    detail=f"Location outside {name} raster"
                )

            data = src.read(1, masked=True)
            pixel = data[row, col]

            if np.ma.is_masked(pixel) or not np.isfinite(pixel):
                raise HTTPException(
                    status_code=404,
                    detail=f"No valid {name} observation at this location"
                )

            pixel_data[name] = float(pixel)

            if name == "LST":
                pixel_row = row
                pixel_col = col

    lst = pixel_data["LST"]
    ndvi = pixel_data["NDVI"]
    hotspot_value = pixel_data["Hotspots"]

    recommendation = generate_recommendation(lst, ndvi)
    priority = calculate_priority_score(lst, ndvi)

    return {
        "latitude": lat,
        "longitude": lon,
        "row": pixel_row,
        "column": pixel_col,
        "LST_Celsius": lst,
        "NDVI": ndvi,
        "is_hotspot": hotspot_value == 1,
        "risk": recommendation["risk"],
        "recommendation": recommendation["recommendation"],
        "priority_score": priority["priority_score"],
        "priority_level": priority["priority_level"]
    }
