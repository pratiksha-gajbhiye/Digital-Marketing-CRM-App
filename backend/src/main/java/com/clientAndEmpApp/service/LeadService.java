package com.clientAndEmpApp.service;



import java.util.List;

import com.clientAndEmpApp.model.Lead;

public interface LeadService {

    List<Lead> getAllLeads();

    Lead getLeadById(Long id);

    Lead createLead(Lead lead);

    Lead updateLead(Long id, Lead updatedLead);

    void softDeleteLead(Long id);

    void restoreLead(Long id); // optional
}
