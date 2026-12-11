# Courier prototypes for UX research

Two independently built versions of the same Courier task. One used Codex alone. The other used Codex with Reverse Engineer Anything (REA) to inspect the signed-out Uber Courier flow.

**[Try both Los Angeles prototypes](https://turingtested.github.io/courier-uxr/)**

| Method | Try the Los Angeles demo | Inspect the demo code | Inspect the original study code |
| --- | --- | --- | --- |
| Codex alone | [Open prototype](https://turingtested.github.io/courier-uxr/codex.html) | [codex.html](codex.html) | [Prototype A](study/Prototype-A.html) |
| Codex with REA | [Open prototype](https://turingtested.github.io/courier-uxr/codex-rea.html) | [codex-rea.html](codex-rea.html) | [Prototype B](study/Prototype-B.html) |

## Try the route from the article

1. Open either prototype and choose **Courier**.
2. For pickup, type **630 W 5th St** and select **Los Angeles Central Library** from the suggestions.
3. For drop-off, type **221 S Grand Ave** and select **The Broad**. Notice what the map shows before you press **Search**.
4. Press **Search** to see the route. Change either stop to try another pair, or use the home control to start again.

The demos use four downtown landmarks and an illustrative map. The task ends at the route preview. Everything runs in your browser. To try it offline, download and extract the repository ZIP, then open `index.html` with the other files alongside it.

## Which builds were timed?

The original task used two Guadalajara landmarks. Codex alone finished its build and checks in **2 minutes 51 seconds**. Codex with REA took **5 minutes** and had the additional task of capturing the live Courier flow. Each method ran once. Both prototypes showed the route after Search. During the live inspection, Uber showed the route as soon as the second address was selected.

The [original HTML files and shared assets](study/) are preserved from study revision `2ac807ea828f07188b030617aa60818ca7ec7de3`. The Los Angeles versions adapt the locations, activity examples and map so readers can try the route pictured in the article. The reported times belong to the Guadalajara builds.
