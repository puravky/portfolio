import { siteConfig } from "@/site-config";

export function FirstArticle() {
  return (
    <>
      <p>Hey, I&apos;m Purav. Digitally, most people know me as <strong>Async</strong>.</p>
      <p>This is my first ever article. I&apos;ve shipped a lot of code and almost no words, so think of this as the &quot;hello world&quot; of the blog.</p>

      <h2>The short version</h2>
      <dl className="writing-details">
        <dt>Name</dt><dd>Purav Kumar, 20</dd>
        <dt>Studying</dt><dd>B.Tech Software Engineering, <a href="https://dtu.ac.in">DTU</a></dd>
        <dt>Based in</dt><dd>New Delhi, India</dd>
        <dt>Focus</dt><dd>Full-stack and AI products</dd>
        <dt>Find me</dt><dd><a href="https://puravky.me">puravky.me</a> · <a href={siteConfig.social.github}>GitHub</a> · <a href={siteConfig.social.linkedin}>LinkedIn</a></dd>
      </dl>

      <h2>How I got here</h2>
      <p>I&apos;ve loved code for as long as I can remember building things with it. Somewhere along the way, &quot;I like coding&quot; became &quot;I like shipping,&quot; and I stopped collecting tutorials and started collecting deployed projects.</p>

      <h2>What kind of techie am I?</h2>
      <p>A <strong>builder first</strong>. If I can&apos;t click a link and use the thing, it isn&apos;t finished.</p>
      <ul>
        <li><strong>Full-stack range:</strong> Next.js, React, Node.js, FastAPI, Angular, and React Native when a mobile app is needed.</li>
        <li><strong>AI that actually runs:</strong> <a href="https://www.langchain.com">LangChain</a>, <a href="https://langchain-ai.github.io/langgraph/">LangGraph</a>, <a href="https://github.com/pgvector/pgvector">pgvector</a>, <a href="https://cohere.com">Cohere</a> and <a href="https://groq.com">Groq</a>, all inside real products.</li>
      </ul>
      <figure className="writing-loop">
        <ol>
          <li>Spot a problem</li>
          <li>Prototype fast</li>
          <li>Deploy</li>
          <li>Get feedback</li>
        </ol>
        <figcaption>Use the feedback to refine the prototype and repeat.</figcaption>
      </figure>

      <h2>Things I&apos;ve built</h2>
      <table>
        <thead><tr><th scope="col">Project</th><th scope="col">What it is</th></tr></thead>
        <tbody>
          <tr><th scope="row">StubbleWatch</th><td>Early-warning app for stubble-burning smoke in Delhi NCR, built on AWS for Environmental Hacks.</td></tr>
          <tr><th scope="row">Metro Wrapped</th><td>A &quot;Wrapped&quot;-style site that turns your Delhi Metro journeys into a shareable archetype card.</td></tr>
          <tr><th scope="row">VoltKey</th><td>A unified LLM gateway for Indian developers.</td></tr>
          <tr><th scope="row">ScoutDeck</th><td>AI platform for discovering opportunities, built for Dora Hacks 2.0.</td></tr>
        </tbody>
      </table>
      <p>I also interned as a Full Stack Developer at Beat22, a beats marketplace startup, building their Angular and React Native app. Outside code, I&apos;m Hospitality Co-Head for Engifest at DTU, which is engineering of a different kind: people, logistics, and staying calm when plans change.</p>

      <h2>Me, as code</h2>
      <pre><code>{`const me = {
  name: "Purav Kumar",
  alias: "Async",
  focus: ["Full-stack", "AI/ML products"],
  motto: "Ship it, then make it better",
  currentlyLearning: "How to write, apparently",
} as const;`}</code></pre>

      <h2>What&apos;s next</h2>
      <p>Build breakdowns of things I&apos;ve shipped, notes on AI features that survive real users, and honest student-dev life. Short and practical.</p>
      <blockquote>Always happy to talk to other student developers and builders.</blockquote>
      <p><a href={siteConfig.social.x}>Find me on X</a>.</p>
      <p>Thanks for reading.</p>
    </>
  );
}
