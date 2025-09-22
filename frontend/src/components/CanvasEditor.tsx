// components/CanvasEditor.tsx
import { Stage, Layer, Rect, Image, Text } from "react-konva";
import useImage from "use-image";

export default function CanvasEditor({ step, onHotspotsChange }) {
  const [img] = useImage(step.src);
  const width = 900, height = 600;

  const handleDragEnd = (i: number, e) => {
    const node = e.target;
    const newHotspots = [...step.hotspots];
    newHotspots[i] = {
      ...newHotspots[i],
      x: node.x() / width,
      y: node.y() / height
    };
    onHotspotsChange(newHotspots);
  };

  return (
    <Stage width={width} height={height}>
      <Layer>
        <Image image={img} width={width} height={height} />
        {step.hotspots.map((h, i) => (
          <Rect
            key={i}
            x={h.x * width}
            y={h.y * height}
            width={h.w * width}
            height={h.h * height}
            draggable
            onDragEnd={(e) => handleDragEnd(i, e)}
            stroke="red"
          />
        ))}
      </Layer>
    </Stage>
  );
}
