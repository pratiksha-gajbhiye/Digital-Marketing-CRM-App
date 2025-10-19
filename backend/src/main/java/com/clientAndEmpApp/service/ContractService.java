package com.clientAndEmpApp.service;

import com.clientAndEmpApp.model.Contract;
import java.util.List;

public interface ContractService {
    Contract saveContract(Contract contract);
    Contract getContractById(Long id);
    List<Contract> getAllContracts();
    List<Contract> getContractsByClient(Long clientId);
    Contract updateContract(Long id, Contract contract);
    void deleteContract(Long id);
}
