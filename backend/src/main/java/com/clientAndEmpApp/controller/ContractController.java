package com.clientAndEmpApp.controller;

import com.clientAndEmpApp.model.Contract;
import com.clientAndEmpApp.service.ContractService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/contracts")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000") // React frontend access
public class ContractController {

    private final ContractService contractService;

    
    public ContractController(ContractService contractService) {
		super();
		this.contractService = contractService;
	}

	@PostMapping
    public Contract createContract(@RequestBody Contract contract) {
        return contractService.saveContract(contract);
    }

    @GetMapping("/{id}")
    public Contract getContract(@PathVariable Long id) {
        return contractService.getContractById(id);
    }

    @GetMapping
    public List<Contract> getAllContracts() {
        return contractService.getAllContracts();
    }

    @GetMapping("/client/{clientId}")
    public List<Contract> getContractsByClient(@PathVariable Long clientId) {
        return contractService.getContractsByClient(clientId);
    }

    @PutMapping("/{id}")
    public Contract updateContract(@PathVariable Long id, @RequestBody Contract contract) {
        return contractService.updateContract(id, contract);
    }

    @DeleteMapping("/{id}")
    public String deleteContract(@PathVariable Long id) {
        contractService.deleteContract(id);
        return "Contract deleted successfully with id " + id;
    }
}
