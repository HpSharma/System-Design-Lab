# Day 1 · From user action to system boundaries

**0–20 minutes.** A browser asks for a product. DNS resolves the name. A TLS connection protects the request in transit. A load balancer picks a healthy API instance. The API checks access and reads the record from a database. With a write, the database might commit even if the connection drops as the server replies.

**20–35 minutes.** At the high level, describe the API, database and network links. At the low level, define the method, data types, transaction and error response. A functional requirement says the customer can retrieve an order. A measurable quality goal might be that 95% of status reads finish in 250 ms or less over a day under an agreed load. That number is an exercise assumption.

**First check.** An API commits an order but loses its response. What can the browser safely conclude?

*Coach stops here.* Acknowledge a correct distinction and teach one missing concept before continuing.

**35–80 minutes.** Sketch the request path for a reservation. Mark two places a timeout could occur. Specify two actions and two measurable targets with units. Explain how you would test one of them. This is a request trace. The full architecture comes later.

**80–105 minutes.** Change one condition. Status reads meet the latency target but show an old state for four minutes. Ask the learner to propose a second metric. Then ask them to zoom into a method signature and name an error the UI must handle.

**105–120 minutes.** Save the trace and score. Separate evidence about a past workplace incident from this fictional exercise. End with tomorrow's next prompt.
