import * as tmImage from "@teachablemachine/image";
import { useEffect, useRef, useState } from "react";

export default function AI() {

  const webcamRef = useRef(null);

  const [prediction, setPrediction] = useState("Loading AI...");

  useEffect(() => {

    let model;
    let webcam;

    async function loadModel() {

      try {

        const URL = "https://teachablemachine.withgoogle.com/models/dt-an-AbF/";

        const modelURL = URL + "model.json";
        const metadataURL = URL + "metadata.json";

        model = await tmImage.load(modelURL, metadataURL);

        webcam = new tmImage.Webcam(350, 250, true);

        await webcam.setup();

        await webcam.play();

        if (webcamRef.current) {

          webcamRef.current.innerHTML = "";

          webcamRef.current.appendChild(webcam.canvas);
        }

        window.requestAnimationFrame(loop);

      } catch (error) {

        console.error(error);

        setPrediction("Camera access failed.");
      }
    }

    async function loop() {

      webcam.update();

      const predictions = await model.predict(webcam.canvas);

      let highest = predictions[0];

      predictions.forEach((p) => {

        if (p.probability > highest.probability) {

          highest = p;
        }
      });

      setPrediction(
        `${highest.className} (${(highest.probability * 100).toFixed(1)}%)`
      );

      // OPTIONAL: SEND TO FLASK BACKEND
      fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prediction: highest.className,
          confidence: highest.probability,
        }),
      }).catch(() => {
        // ignore backend errors for now
      });

      window.requestAnimationFrame(loop);
    }

    loadModel();

  }, []);

  return (

    <div className="space-y-4">

      <h1 className="text-2xl font-bold text-green-700">
        TechnoGrowth AI Detection
      </h1>

      <div className="flex flex-col lg:flex-row gap-6 items-start">

        <div
          ref={webcamRef}
          className="border-2 border-green-600 rounded-xl overflow-hidden bg-black w-[350px] h-[250px]"
        />

        <div className="bg-green-50 border border-green-200 rounded-xl p-4 min-w-[250px]">

          <p className="text-lg font-semibold text-green-700">
            Current Growth Stage
          </p>

          <p className="text-2xl font-bold mt-3">
            {prediction}
          </p>

          <div className="mt-4 text-sm text-gray-600">
            <p>AI detects:</p>

            <ul className="list-disc ml-5 mt-2">
              <li>Early Stage</li>
              <li>Mid Stage</li>
              <li>Mature Stage</li>
            </ul>
          </div>

        </div>

      </div>

    </div>
  );
}