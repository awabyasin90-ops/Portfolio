"""Fit provisional pinhole cameras to manually marked photo/model landmarks.

Run from the repository root with:
    uv run --with numpy --with scipy --with opencv-python --with matplotlib \
      docs/design/graduation-robot/qa/register-photos.py

This is a diagnostic, not a claim that photo or model geometry is calibrated.
"""
import json
from pathlib import Path

import cv2
import matplotlib.pyplot as plt
import numpy as np
from PIL import Image
from scipy.optimize import least_squares

HERE = Path(__file__).resolve().parent
DATA = json.loads((HERE / 'photo-landmarks.json').read_text())


def fit_view(view):
    image = Image.open(view['image'])
    width, height = image.size
    points = view['landmarks']
    world = np.array([point['model_xyz_mm'] for point in points], dtype=np.float64)
    measured = np.array([point['photo_xy_px'] for point in points], dtype=np.float64)
    uncertainties = np.array([point['uncertainty_px'] for point in points], dtype=np.float64)
    centre = (width / 2, height / 2)
    initial_focal = 1.25 * width
    intrinsics = np.array([[initial_focal, 0, centre[0]],
                           [0, initial_focal, centre[1]], [0, 0, 1]], dtype=np.float64)
    ok, rotation, translation = cv2.solvePnP(world, measured, intrinsics, None,
                                               flags=cv2.SOLVEPNP_ITERATIVE)
    if not ok:
        raise RuntimeError(f"Camera initialization failed for {view['name']}")

    def projected(parameters):
        focal = np.exp(parameters[6])
        matrix = np.array([[focal, 0, centre[0]],
                           [0, focal, centre[1]], [0, 0, 1]], dtype=np.float64)
        xy, _ = cv2.projectPoints(world, parameters[:3], parameters[3:6], matrix, None)
        return xy.reshape(-1, 2)

    start = np.r_[rotation.ravel(), translation.ravel(), np.log(initial_focal)]
    result = least_squares(lambda parameters: ((projected(parameters) - measured) /
                                              uncertainties[:, None]).ravel(),
                           start, max_nfev=5000)
    fitted = projected(result.x)
    error = fitted - measured
    pixels = np.linalg.norm(error, axis=1)
    report = {
        'view': view['name'], 'image_size_px': [width, height],
        'camera': 'provisional pinhole, square pixels, centre principal point, no distortion',
        'focal_length_px': round(float(np.exp(result.x[6])), 1),
        'rms_reprojection_px': round(float(np.sqrt(np.mean(pixels ** 2))), 1),
        'maximum_reprojection_px': round(float(pixels.max()), 1),
        'landmarks': [
            {'name': point['name'], 'photo_xy_px': point['photo_xy_px'],
             'model_projection_xy_px': [round(float(n), 1) for n in fitted[i]],
             'residual_px': round(float(pixels[i]), 1),
             'marking_uncertainty_px': point['uncertainty_px']}
            for i, point in enumerate(points)
        ],
        'interpretation': 'Residuals mix model geometry, manually marked points, camera assumptions and photo distortion; they are not a percentage match.'
    }
    fig, axis = plt.subplots(figsize=(7.5, 10), dpi=160)
    axis.imshow(image)
    axis.scatter(measured[:, 0], measured[:, 1], s=30, c='#00cfff',
                 edgecolors='black', linewidths=.5, label='Photo mark')
    axis.scatter(fitted[:, 0], fitted[:, 1], s=35, c='#ff725c', marker='x',
                 linewidths=1.3, label='Model projection')
    for point, actual, prediction in zip(points, measured, fitted):
        axis.plot([actual[0], prediction[0]], [actual[1], prediction[1]],
                  color='#ff725c', linewidth=.7, alpha=.8)
        axis.annotate(point['name'], actual + [8, -6], fontsize=6, color='white',
                      bbox={'facecolor':'#111', 'alpha':.7, 'pad':1, 'edgecolor':'none'})
    axis.set(xlim=(0, width), ylim=(height, 0), title=f"{view['name']} · provisional camera fit")
    axis.legend(loc='lower right', fontsize=7)
    fig.tight_layout()
    fig.savefig(HERE / f"camera-fit-{view['name']}.png")
    plt.close(fig)
    return report


reports = [fit_view(view) for view in DATA['views']]
(HERE / 'camera-fit-results.json').write_text(json.dumps(reports, indent=2) + '\n')
for report in reports:
    print(report['view'], 'RMS', report['rms_reprojection_px'], 'px',
          'max', report['maximum_reprojection_px'], 'px')
