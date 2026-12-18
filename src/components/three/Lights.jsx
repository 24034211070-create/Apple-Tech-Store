const Lights = () => {
    return (
        <>
            <ambientLight intensity={2} />

            <directionalLight
                position={[5, 5, 5]}
                intensity={3}
            />
            <directionalLight
                position={[-5, 5, -5]}
                intensity={2}
            />
        </>
    );
};

export default Lights;