import { useViewer } from '../../context/ViewerContext.jsx';
import './delivery-flow.js';

export default function DeliveryFlow() {
  const { viewerType } = useViewer();

  return (
    <section id="process" className="mx-auto max-w-6xl px-4 py-24">
      {/* key remounts the element when the mode changes, so the copy is rebuilt */}
      <delivery-flow key={viewerType} mode={viewerType} />
    </section>
  );
}
