import http from "http";
import { routes } from "./routes.js";
import { json } from "./middleware/json.js";
import { extractQueryParams } from "./utils/extract-query-params.js";

const server = http.createServer(async (req, res) => {

    const { method, url } = req; //extrai o metodo e a url da requisicao
    await json(req, res); //chama o middleware json para processar o corpo da requisicao
    const route = routes.find((route) => {  //procura a rota que corresponde ao metodo e a url da requisicao
        return route.method === method && route.path.test(url); //verifica se a rota corresponde ao metodo e a url da requisicao
    });
    if (route) {
        const routeParams = req.url.match(route.path); //extrai os parametros da rota da url da requisicao
        const { query, ...params } = routeParams.groups; //separa os parametros da rota e os parametros de consulta
        req.params = params; //atribui os parametros da rota a requisicao
        req.query = query ? extractQueryParams(query) : {}; //atribui os parametros de query a requisicao
        return route.handler(req, res); //chama o handler da rota
    }
    return res.writeHead(404).end(); //retorna statyus404 se a rota nao for encontrada

});

server.listen(3333, () => {
    console.log("Server rodando http://localhost:3333");
});