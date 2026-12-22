import "@typespec/http";

using TypeSpec.Http;

/** The HTTP API of the product. Every request and response type starts here. */
@service(#{ title: "App API" })
@route("/api")
namespace App;

/** The state of the API. */
model Health {
  status: "ok";
}

/** Tells a monitor that the API answers. */
@route("/health")
@get
op health(): Health;
