package com.clientAndEmpApp.serviceImpl;

import com.clientAndEmpApp.model.Client;
import com.clientAndEmpApp.model.ClientSequence;
import com.clientAndEmpApp.repository.ClientRepository;
import com.clientAndEmpApp.repository.ClientSequenceRepository;
import com.clientAndEmpApp.service.ClientService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ClientServiceImpl implements ClientService {

    @Autowired
    private ClientRepository clientRepository;

    @Autowired
    private ClientSequenceRepository sequenceRepository;

    @Override
    @Transactional
    public Client addClient(Client client) {
        client.setClientId(generateClientId());

        // If campaign start date/time not provided, set current
        if (client.getCampaignStartDateTime() == null) {
            client.setCampaignStartDateTime(LocalDateTime.now());
        }

        return clientRepository.save(client);
    }

    @Override
    @Transactional
    public Client updateClient(Long id, Client updatedClient) {
        Client client = clientRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Client not found"));

        client.setBusinessName(updatedClient.getBusinessName());
        client.setContactPerson(updatedClient.getContactPerson());
        client.setEmail(updatedClient.getEmail());
        client.setPhone(updatedClient.getPhone());
        client.setWebsite(updatedClient.getWebsite());
        client.setIndustry(updatedClient.getIndustry());
        client.setCompanySize(updatedClient.getCompanySize());
        client.setServicesOpted(updatedClient.getServicesOpted());
        client.setMonthlyBudget(updatedClient.getMonthlyBudget());
        client.setCampaignStartDateTime(updatedClient.getCampaignStartDateTime());
        client.setContractType(updatedClient.getContractType());
        client.setStatus(updatedClient.getStatus());
        client.setAssignedManager(updatedClient.getAssignedManager());
        client.setGstNumber(updatedClient.getGstNumber());
        client.setLeadSource(updatedClient.getLeadSource());
        client.setTargetAudience(updatedClient.getTargetAudience());
        client.setKpis(updatedClient.getKpis());
        client.setPaymentTerms(updatedClient.getPaymentTerms());
        client.setCurrency(updatedClient.getCurrency());
        client.setNotes(updatedClient.getNotes());
        client.setDeleted(updatedClient.isDeleted());
        client.setOnline(updatedClient.isOnline());
        client.setBusinessCategory(updatedClient.getBusinessCategory());

        return clientRepository.save(client);
    }

    @Override
    @Transactional
    public void deleteClient(Long id) {
        Client client = clientRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Client not found"));
        client.setDeleted(true); // soft delete
        clientRepository.save(client);
    }

    @Override
    public Client getClientById(Long id) {
        return clientRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Client not found"));
    }

    @Override
    public List<Client> getAllClients() {
        return clientRepository.findAll();
    }

    // ----------------- Helper -----------------
    private synchronized String generateClientId() {
        int year = LocalDateTime.now().getYear();

        ClientSequence cs = sequenceRepository.findById(year)
                .orElse(new ClientSequence(year, 0));

        cs.setSeq(cs.getSeq() + 1);
        sequenceRepository.save(cs);

        return String.format("CUST-%d-%03d", year, cs.getSeq());
    }
}
