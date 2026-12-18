import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Lights from "./Lights";
import Scene from "./Scene";

const HeroPhone = () => {
    return (
        <>
        {/* <img src={Phone} alt="" /> */}

            <div
                style={{

                    width: "100%",
                    height: "628px",

                }}
            >

                <Canvas
                    camera={{
                        position: [0, 0, 5],
                        fov: 35,
                    }}
                >
                    <Lights />
                    <Scene />

                    <OrbitControls
                        enableZoom={false}
                        enablePan={false}
                    />
                </Canvas>

            </div>
        </>
    );
};

export default HeroPhone;