/**
 * @return {Object}
 * @properties={typeid:24,uuid:"ED5985D2-144F-4C2C-84C3-BAC9B99F681E"}
 */
function ws_read(path) {
	try {
		if (path == 'swagger.json') {

			//https://swagger.io/docs/specification/2-0/describing-request-body/
			var restRequest = plugins.rest_ws.getRequest();
			var host = restRequest.getHeader('host');
			if (host && (!host.startsWith('http://') || !host.startsWith('https://'))) {
				host = 'https://' + host;
			}
			var json = scopes.swaggerJSON.generateSwaggerJSON(host);
			application.output(JSON.stringify(json), LOGGINGLEVEL.DEBUG)
			return json;
		} else {
			return { };
		}
	} finally {
		//We now force kill the current client to be sure that one isn't blocking
		if(application.isInDeveloper()) {
			plugins.clientmanager.shutDownClient(security.getClientID());
		}
	}
}
