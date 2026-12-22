---
name: prove-gate
description: Prove that a check really fails on the problem it must catch. Use after you add or change a lint rule, a check task, a tool config or a CI step.
---

# Prove a gate

A check that reads no files passes too. A green result alone proves nothing.

1. Make sure that `mise run check:<name>` passes.
2. Write one real violation that the check must catch.
3. Run `mise run check:<name>`. Make sure that it fails and that its message
   names the file and the rule that you expect.
4. Remove the violation and run the check again.
5. Write the violation and the result in "How I checked it" of the pull
   request.
