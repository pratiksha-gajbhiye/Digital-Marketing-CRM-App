package com.clientAndEmpApp.serviceImpl;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import com.clientAndEmpApp.model.Lead;
import com.clientAndEmpApp.repository.LeadRepository;
import com.clientAndEmpApp.service.LeadService;

import java.util.List;

@Service
@RequiredArgsConstructor
public class LeadServiceImpl implements LeadService {

    private final LeadRepository leadRepository;

    
    
    public LeadServiceImpl(LeadRepository leadRepository) {
		super();
		this.leadRepository = leadRepository;
	}

	@Override
    public List<Lead> getAllLeads() {
        return leadRepository.findByDeletedFalse();
    }

    @Override
    public Lead getLeadById(Long id) {
        return leadRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Lead not found with id: " + id));
    }

    @Override
    public Lead createLead(Lead lead) {
        return leadRepository.save(lead);
    }

    @Override
    public Lead updateLead(Long id, Lead updatedLead) {
        Lead lead = getLeadById(id);
        lead.setName(updatedLead.getName());
        lead.setEmail(updatedLead.getEmail());
        lead.setPhone(updatedLead.getPhone());
        lead.setLeadSource(updatedLead.getLeadSource());
        lead.setStatus(updatedLead.getStatus());
        lead.setPriority(updatedLead.getPriority());
        lead.setFollowUpSchedule(updatedLead.getFollowUpSchedule());
        lead.setNotes(updatedLead.getNotes());
        return leadRepository.save(lead);
    }

    @Override
    public void softDeleteLead(Long id) {
        Lead lead = getLeadById(id);
        lead.setDeleted(true);
        leadRepository.save(lead);
    }

    @Override
    public void restoreLead(Long id) {
        Lead lead = getLeadById(id);
        lead.setDeleted(false);
        leadRepository.save(lead);
    }
}
