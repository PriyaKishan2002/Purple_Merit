
import { useRef, useState } from "react";
import PhotoPreview from "./upload/PhotoPreview";
import CropPhoto from "./upload/CropPhoto";

const PREVIEW_SIZE = 376;
const CROP_SIZE = 280;

export default function UploadPicture({ onSave }) {
  const picker = useRef(null);

  const [preview, setPreview] = useState("");
  const [photo, setPhoto] = useState("");
  const [crop, setCrop] = useState(false);
  const [large, setLarge] = useState(false);
  const [fileError, setFileError] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [imageSize, setImageSize] = useState(null);
  const [drag, setDrag] = useState(null);

  const baseScale = imageSize
    ? Math.max(
        PREVIEW_SIZE / imageSize.width,
        PREVIEW_SIZE / imageSize.height,
      )
    : 1;

  const scale = baseScale * zoom;
  const renderedWidth = imageSize ? imageSize.width * scale : 0;
  const renderedHeight = imageSize ? imageSize.height * scale : 0;

  const clampOffset = (x, y, currentWidth, currentHeight) => ({
    x: Math.max(
      -(currentWidth - CROP_SIZE) / 2,
      Math.min((currentWidth - CROP_SIZE) / 2, x),
    ),
    y: Math.max(
      -(currentHeight - CROP_SIZE) / 2,
      Math.min((currentHeight - CROP_SIZE) / 2, y),
    ),
  });

  const choosePhoto = (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";

    if (!file) return;

    setLarge(false);
    setFileError(false);

    if (!["image/png", "image/jpeg"].includes(file.type)) {
      setFileError(true);
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setLarge(true);
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setPreview(reader.result);
      setZoom(1);
      setOffset({ x: 0, y: 0 });
      setImageSize(null);
      setCrop(true);
    };

    reader.onerror = () => setFileError(true);
    reader.readAsDataURL(file);
  };

  const handleImageLoad = (e) => {
    setImageSize({
      width: e.target.naturalWidth,
      height: e.target.naturalHeight,
    });
  };

  const handleZoom = (e) => {
    const nextZoom = Number(e.target.value);
    const nextScale = baseScale * nextZoom;

    setZoom(nextZoom);

    if (imageSize) {
      setOffset(
        clampOffset(
          offset.x,
          offset.y,
          imageSize.width * nextScale,
          imageSize.height * nextScale,
        ),
      );
    }
  };

  const handlePointerDown = (e) => {
    if (!imageSize) return;

    e.currentTarget.setPointerCapture(e.pointerId);

    setDrag({
      x: e.clientX,
      y: e.clientY,
      offsetX: offset.x,
      offsetY: offset.y,
    });
  };

  const handlePointerMove = (e) => {
    if (!drag || !imageSize) return;

    const x = drag.offsetX + e.clientX - drag.x;
    const y = drag.offsetY + e.clientY - drag.y;

    setOffset(clampOffset(x, y, renderedWidth, renderedHeight));
  };

  const savePhoto = () => {
    if (!imageSize) return;

    const canvas = document.createElement("canvas");
    const outputSize = 560;

    canvas.width = outputSize;
    canvas.height = outputSize;

    const ctx = canvas.getContext("2d");
    const image = new Image();

    image.onload = () => {
      const sourceSize = CROP_SIZE / scale;
      const sourceX =
        (imageSize.width - sourceSize) / 2 - offset.x / scale;
      const sourceY =
        (imageSize.height - sourceSize) / 2 - offset.y / scale;

      ctx.drawImage(
        image,
        sourceX,
        sourceY,
        sourceSize,
        sourceSize,
        0,
        0,
        outputSize,
        outputSize,
      );

      const croppedImage = canvas.toDataURL("image/jpeg", 0.92);

      setPhoto(croppedImage);
      onSave?.(croppedImage);
      setCrop(false);
    };

    image.src = preview;
  };

  return (
    <>
      <input
        ref={picker}
        type="file"
        accept="image/png,image/jpeg"
        className="hidden"
        onChange={choosePhoto}
      />

      <PhotoPreview
        photo={photo}
        picker={picker}
        large={large}
        fileError={fileError}
      />

      {crop && (
        <CropPhoto
          preview={preview}
          zoom={zoom}
          offset={offset}
          renderedWidth={renderedWidth}
          renderedHeight={renderedHeight}
          imageSize={imageSize}
          onImageLoad={handleImageLoad}
          onZoom={handleZoom}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={() => setDrag(null)}
          onSave={savePhoto}
          onCancel={() => {
            setCrop(false);
            setDrag(null);
          }}
        />
      )}
    </>
  );
}
