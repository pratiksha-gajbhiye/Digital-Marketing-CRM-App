package com.clientAndEmpApp.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ClientSequence {

    @Id
    private Integer year;

    private Integer seq;

	public ClientSequence() {
		super();
	}

	public ClientSequence(Integer year, Integer seq) {
		super();
		this.year = year;
		this.seq = seq;
	}

	public Integer getYear() {
		return year;
	}

	public void setYear(Integer year) {
		this.year = year;
	}

	public Integer getSeq() {
		return seq;
	}

	public void setSeq(Integer seq) {
		this.seq = seq;
	}




}
