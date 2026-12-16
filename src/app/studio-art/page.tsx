import Link from "next/link"

export default function Page() {
  return (
    <main className="container">
      <h2 className="my-3">Studio Art</h2>
      <ol className="list-style-none" id="lesson-list">
        <li>
          <Link href="/studio-art/welcome">Lesson: Welcome</Link>
        </li>
        <li>
          <Link href="/studio-art/expectations">Lesson: Expectations</Link>
        </li>
        <li>
          <Link href="/studio-art/procedure">Lesson: Procedure</Link>
        </li>
        <li>
          <Link href="/studio-art/safety">Lesson: Safety</Link>
        </li>
        <li>
          <Link href="/studio-art/drawing-tools-1">Lesson: Drawing Tools 1</Link>
        </li>
        <li>
          <Link href="/studio-art/drawing-tools-2">Lesson: Drawing Tools 2</Link>
        </li>
        <li>
          <Link href="/studio-art/drawing-tools-3">Lesson: Drawing Tools 3</Link>
        </li>
        <li>
          <Link href="/studio-art/drawing-tools-4">Lesson: Drawing Tools 4</Link>
        </li>
        <li>
          <Link href="/studio-art/elements-of-art">Lesson: Elements of Art 1</Link>
        </li>
        <li>
          <Link href="/studio-art/elements-of-art-2">Lesson: Elements of Art 2</Link>
        </li>
        <li>
          <Link href="/studio-art/elements-of-art-3">Lesson: Elements of Art 3</Link>
        </li>
        <li>
          <Link href="/studio-art/elements-of-art-4">Lesson: Elements of Art 4</Link>
        </li>
        <li>
          <Link href="/studio-art/observational-drawing-1">Lesson: Observational Drawing 1</Link>
        </li>
        <li>
          <Link href="/studio-art/observational-drawing-2">Lesson: Observational Drawing 2</Link>
        </li>
        <li>
          <Link href="/studio-art/observational-drawing-3">Lesson: Observational Drawing 3</Link>
        </li>
        <li>
          <Link href="/studio-art/abstract-art-1">Lesson: Abstract Art 1</Link>
        </li>
        <li>
          <Link href="/studio-art/abstract-art-2">Lesson: Abstract Art 2</Link>
        </li>
        <li>
          <Link href="/studio-art/abstract-art-3">Lesson: Abstract Art 3</Link>
        </li>
        <li>
          <Link href="/studio-art/color-theory-1">Lesson: Color Theory 1</Link>
        </li>
        <li>
          <Link href="/studio-art/color-theory-2">Lesson: Color Theory 2</Link>
        </li>
        <li>
          <Link href="/studio-art/color-theory-3">Lesson: Color Theory 3</Link>
        </li>
        <li>
          <Link href="/studio-art/wow-2">Lesson: WOW 2</Link>
        </li>
        <li>
          <Link href="/studio-art/wow-3">Lesson: WOW 3</Link>
        </li>
        <li>
          <Link href="/studio-art/wow-4">Lesson: WOW 4</Link>
        </li>
      </ol>
    </main>
  );
}
