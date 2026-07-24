import ClientRespository from '../repositories/client.repository.js';
async function createClient(client){
    return ClientRespository.insertClient(client);
}

export default {
    createClient
}