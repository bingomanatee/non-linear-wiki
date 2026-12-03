# Player access

Targeted story access allows a named player backend to read a protected story
without asking each reader to sign in. It does not authorize editing.

Configure a player from the story's [Access tab](../guide/access). Store the
resulting credential on the backend and use the setup instructions for that
player. The browser should receive story responses, not the credential.

The backend can serve ordinary-looking content paths on the player's domain.
It must constrain upstream requests to the registered story and supported
reading operations. A generic proxy to arbitrary URLs would defeat that scope.

Private published objects can be read by a properly scoped AWS role where that
player's deployment supports direct storage access. That role is deployment
configuration, not a secret to embed in a browser or a database permission for
an authoring agent.

Origin checks and CORS can reduce cross-site browser use but cannot stop an
unrelated server from imitating an HTTP request. Keep the actual credential
check on the server and use bounded requests, caching, monitoring, and revocation.

This guide does not promise copy prevention: a reader can retain content already
delivered to them. It also does not treat player access as an author token.
