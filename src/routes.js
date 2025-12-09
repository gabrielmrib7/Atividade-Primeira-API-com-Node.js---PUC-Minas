import { randomUUID } from "node:crypto";
import { Database } from "./db.js";
import { buildRoutePath } from "./utils/build-route-path.js";

const db = new Database(); //instancia do "banco de dados"

export const routes = [
    {
        method: "GET", //metodo http
        path: buildRoutePath("/users"), //caminho da rota
        handler: (req, res) => { //funcao que sera executada quando a rota for chamada
            const {query} = req.query; //extrai o parametro de consulta 'query' da requisicao
            let users = []; 
            users = db.select("users", query ? {name: query} : null); //seleciona os usuarios do banco de dados, 
            // filtrando pelo nome se o parametro 'query' estiver presente
           
            console.log(users);
            return res.end(JSON.stringify(users));
        },
        
        
    },

    {
        method: "POST",
        path: buildRoutePath("/users"),
        handler: (req, res) => {
            const {name, email} = req.body; //extrai o nome e email do corpo da requisicao
            db.insert("users", {
                id: randomUUID(), //gera um id aleatori para o novo usuario
                name,
                email,
            }); 
            return res.writeHead(201).end(); //insere o novo usuario no banco de dados e retorna o status http 201 (criado)
        }
    }
]