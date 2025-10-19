package com.clientAndEmpApp.serviceImpl;

import com.clientAndEmpApp.model.Client;
import com.clientAndEmpApp.model.Contract;
import com.clientAndEmpApp.repository.ContractRepository;
import com.clientAndEmpApp.repository.ClientRepository;
import com.clientAndEmpApp.service.ContractService;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ContractServiceImpl implements ContractService {

    private final ContractRepository contractRepository;
    private final ClientRepository clientRepository;

    
    
    public ContractServiceImpl(ContractRepository contractRepository, ClientRepository clientRepository) {
		super();
		this.contractRepository = contractRepository;
		this.clientRepository = clientRepository;
	}

	@Override
    public Contract saveContract(Contract contract) {
        // 🧠 If client exists, fetch details and copy snapshot fields
        if (contract.getClient() != null && contract.getClient().getId() != null) {
            Client client = clientRepository.findById(contract.getClient().getId())
                    .orElseThrow(() -> new RuntimeException("Client not found with id " + contract.getClient().getId()));

            contract.setClient(client);
            contract.setClientBusinessName(client.getBusinessName());
            contract.setClientContactPerson(client.getContactPerson());
        }

        contract.setCreatedAt(LocalDateTime.now());
        contract.setLastUpdated(LocalDateTime.now());

        return contractRepository.save(contract);
    }

    @Override
    public Contract getContractById(Long id) {
        return contractRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Contract not found with id " + id));
    }

    @Override
    public List<Contract> getAllContracts() {
        return contractRepository.findAll();
    }

    @Override
    public List<Contract> getContractsByClient(Long clientId) {
        return contractRepository.findByClientId(clientId);
    }

    @Override
    public Contract updateContract(Long id, Contract updatedContract) {
        Contract existing = getContractById(id);

        existing.setTitle(updatedContract.getTitle());
        existing.setDescription(updatedContract.getDescription());
        existing.setProjectName(updatedContract.getProjectName());
        existing.setProjectStartDate(updatedContract.getProjectStartDate());
        existing.setProjectEndDate(updatedContract.getProjectEndDate());
        existing.setProjectManager(updatedContract.getProjectManager());
        existing.setContractValue(updatedContract.getContractValue());
        existing.setCurrency(updatedContract.getCurrency());
        existing.setPaymentTerms(updatedContract.getPaymentTerms());
        existing.setBillingCycle(updatedContract.getBillingCycle());
        existing.setStatus(updatedContract.getStatus());
        existing.setSignedDate(updatedContract.getSignedDate());
        existing.setExpiryDate(updatedContract.getExpiryDate());
        existing.setRenewalTerms(updatedContract.getRenewalTerms());
        existing.setTerminationClause(updatedContract.getTerminationClause());
        existing.setConfidentialityClause(updatedContract.getConfidentialityClause());
        existing.setSlaDetails(updatedContract.getSlaDetails());
        existing.setGoverningLaw(updatedContract.getGoverningLaw());
        existing.setFileName(updatedContract.getFileName());
        existing.setFilePath(updatedContract.getFilePath());
        existing.setUploadedBy(updatedContract.getUploadedBy());
        existing.setLastUpdated(LocalDateTime.now());

        // 🧠 Update snapshot if client changed
        if (updatedContract.getClient() != null && updatedContract.getClient().getId() != null) {
            Client client = clientRepository.findById(updatedContract.getClient().getId())
                    .orElseThrow(() -> new RuntimeException("Client not found with id " + updatedContract.getClient().getId()));

            existing.setClient(client);
            existing.setClientBusinessName(client.getBusinessName());
            existing.setClientContactPerson(client.getContactPerson());
        }

        return contractRepository.save(existing);
    }

    @Override
    public void deleteContract(Long id) {
        contractRepository.deleteById(id);
    }
}
