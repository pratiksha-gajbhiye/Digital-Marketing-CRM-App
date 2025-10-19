package com.clientAndEmpApp.service;


import java.util.List;

import com.clientAndEmpApp.dto.ClientDTO;
import com.clientAndEmpApp.model.Client;



public interface ClientService {
    Client addClient(Client client);
    Client updateClient(Long id, Client client);
    void deleteClient(Long id);
    Client getClientById(Long id);
    List<Client> getAllClients();
}


