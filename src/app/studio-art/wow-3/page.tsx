import Image from "next/image";
import Link from "next/link";

import EffortQuote from "/public/static/images/studio-art/wow/effort-quote.jpg";

export default function Page() {
  return (
    <main className="container">
      <div className="row">
        <div className="col-md-7">
          <h2 className="mt-3 mb-2">Lesson: WOW 3</h2>
          <h4 className="mt-3">Instructions</h4>
          <p>Skills over talent. Effort and skills will triumph over unpracticed talent every time.</p>
          <p>The rewards for this are often intrinsic, or motivated from within.</p>
          <h4 className="mt-3">Sketchbook</h4>
          <ol className="list-style-alpha">
            <li>Draw a winter wonderland.</li>
            <li>What is something that intrinsically motivates you?</li>
            <li>What is your strongest art skill: drawing accurate representations, shading, color theory, or abstract art?</li>
          </ol>
          <h4 className="mt-3">What Do I Need to Do Today?</h4>
          <ol>
            <li>Finish your art references: three to five images, with no tracing.</li>
            <li>Quickly sketch your idea on drawing paper, just to get the idea down.</li>
            <li>Make your final drawing on final paper. Draw lightly, then add paint and color after drawing your light lines.</li>
          </ol>
        </div>
        <aside className="col-md-5 mb-3">
          <Link className="d-block mt-3 mb-3" href={EffortQuote.src} target="_blank">
            <Image
              src={EffortQuote}
              alt="Daisaku Ikeda quote: Great art is created only through diligent and painstaking effort to perfect and polish oneself."
              className="img-fluid rounded"
              style={{ cursor: "zoom-in" }}
            />
          </Link>
        </aside>
      </div>
    </main>
  );
}
