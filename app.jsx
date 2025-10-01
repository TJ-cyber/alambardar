const { useRef } = React;
const { Canvas, useFrame } = ReactThreeFiber;

function Square() {
  const mesh = useRef();
  useFrame(() => {
    mesh.current.rotation.x += 0.01;
    mesh.current.rotation.y += 0.01;
  });
  return (
    <mesh ref={mesh}>
      <boxGeometry args={[2, 2, 2]} />   {/* width, height, depth */}
      <meshStandardMaterial color="#00f5d4" />
    </mesh>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <Canvas camera={{ position: [0, 0, 5] }}>
    <ambientLight intensity={0.6} />
    <directionalLight position={[2, 2, 2]} intensity={1} />
    <Square />
  </Canvas>
);