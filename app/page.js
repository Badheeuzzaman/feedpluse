// app/page.js
import FeedbackForm from "/../components/FeedbackForm";

export default function Home() {
  return (
    <main>
      <h1 className="text-2xl text-center mt-5">
        FeedPulse Feedback
      </h1>
      <FeedbackForm />
    </main>
  );
}