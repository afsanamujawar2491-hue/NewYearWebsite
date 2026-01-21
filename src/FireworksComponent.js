import Fireworks from "react-fireworks";

const settings = {
  rocketsPoint: 50,
  hue: 120,
  delay: { min: 30, max: 60 },
  brightness: { min: 50, max: 80 },
  decay: { min: 0.015, max: 0.03 },
  speed: 2,
  acceleration: 1.05,
  friction: 0.95,
  gravity: 1.5,
};

function FireworksComponent() {
  return <Fireworks options={settings} style={{ width: "100%", height: "100%" }} />;
}
export default FireworksComponent;