import ModalDemo from "./modal/ModalDemo";
import Tabs from "./tabs/Tabs";
import Disclosure from "./disclosure/Disclosure";

export default function PlaygroundPage() {
  return (
    <main className="mx-auto max-w-4xl space-y-12 p-8">
      <h1 className="text-4xl font-bold">
        Accessibility Playground
      </h1>

      <section>
        <h2 className="mb-4 text-2xl font-bold">Modal</h2>
        <ModalDemo />
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-bold">Tabs</h2>
        <Tabs />
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-bold">Disclosure</h2>
        <Disclosure />
      </section>
    </main>
  );
}