import Image from "next/image";
import Link from "next/link";

import Craftsmanship from "/public/static/images/studio-art/wow/craftsmanship.jpg";

export default function Page() {
  return (
    <main className="container">
      <div className="row">
        <div className="col-md-7">
          <h2 className="mt-3 mb-2">Lesson: WOW 2</h2>
          <h4 className="mt-3">Instructions</h4>
          <p>Craftsmanship is the quality of your artwork: neat and complete.</p>
          <p>Craftsmanship does matter in art!</p>
          <ul>
            <li>It helps you build pride in your work.</li>
            <li>It helps you communicate an idea clearly.</li>
            <li>Your art won&apos;t fall apart.</li>
          </ul>
          <h4 className="mt-3">How Can I Choose a Background?</h4>
          <p>
            Choose a background that fits the mood and detail of your main
            subject so it supports your picture without taking away the attention.
          </p>
          <h4 className="mt-3">Sketchbook</h4>
          <ol className="list-style-alpha">
            <li>Use the <Link href="/prompt-generator">Prompt Generator</Link>.</li>
            <li>Why do you think craftsmanship matters?</li>
            <li>What kind of background are you going to use in your artwork and why?</li>
          </ol>
        </div>
        <aside className="col-md-5 mb-3">
          <div style={{ maxWidth: Craftsmanship.width }}>
          <Link className="d-block mt-3 mb-3" href={Craftsmanship.src} target="_blank">
            <Image
              src={Craftsmanship}
              alt="Craftsmanship quality and effort chart comparing five levels of coloring with crayons, pencils, markers, and paint"
              className="img-fluid rounded"
              style={{ cursor: "zoom-in" }}
            />
          </Link>
          <div className="bg-dark text-white rounded p-3">
            <h4>Background Ideas</h4>
            <ul>
              <li><strong className="text-decoration-underline">Simple:</strong> Solid colors or simple patterns.</li>
              <li><strong className="text-decoration-underline">Texture:</strong> Focus on washes and mild texture.</li>
              <li><strong className="text-decoration-underline">Tell a story:</strong> Your background could help support the story told in the foreground.</li>
            </ul>
          </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
