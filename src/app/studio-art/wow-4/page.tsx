import Image from "next/image";
import Link from "next/link";

import Perseverance from "/public/static/images/studio-art/wow/perseverance.jpg";

export default function Page() {
  return (
    <main className="container">
      <div className="row">
        <div className="col-md-7">
          <h2 className="mt-3 mb-2">Lesson: WOW 4</h2>
          <h4 className="mt-3">Instructions</h4>
          <dl>
            <dt>Perseverance</dt>
            <dd>Per-sir-veer-ence</dd>
          </dl>
          <p>
            Never give up! Your art will undoubtedly have an &ldquo;ugly&rdquo;
            stage: the middle stages where you want to be done and can visualize
            the finished artwork, but it takes time to get there. Don&apos;t give
            up or rush through this stage. Pick an area you want to work on to
            keep going!
          </p>
          <p>Give yourself a smaller, manageable goal each day.</p>
          <h4 className="mt-3">Sketchbook</h4>
          <ol className="list-style-alpha">
            <li>Draw something that smells good.</li>
            <li>What is a goal you are going to achieve on your WOW project today?</li>
            <li>How are you going to meet your daily WOW goals?</li>
          </ol>
        </div>
        <aside className="col-md-5 mb-3">
          <Link className="d-block mt-3 mb-3" href={Perseverance.src} target="_blank">
            <Image
              src={Perseverance}
              alt="A character facing a winding mountain path, with the reminder: It might seem daunting now but mountains get climbed one step at a time."
              className="img-fluid rounded"
              style={{ cursor: "zoom-in" }}
            />
          </Link>
        </aside>
      </div>
    </main>
  );
}
