package com.clientAndEmpApp.model;

import java.util.Collection;
import java.util.List;

import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import com.clientAndEmpApp.enum1.Role;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;

@Entity
public class User implements UserDetails{
    @Id @GeneratedValue
    private Long id;

    private String username;
    private String email;
    private String password;
    private boolean online;
    private boolean deleted = false; // soft delete flag

    @Enumerated(EnumType.STRING)
    @Column(length = 50, nullable = false)

    private Role role;

	public User() {
	}


    public User(Long id, String username, String email, String password, boolean online, boolean deleted, Role role) {
		super();
		this.id = id;
		this.username = username;
		this.email = email;
		this.password = password;
		this.online = online;
		this.deleted = deleted;
		this.role = role;
	}







	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getUsername() {
		return username;
	}

	public void setUsername(String username) {
		this.username = username;
	}

	public String getEmail() {
		return email;
	}

	public void setEmail(String email) {
		this.email = email;
	}

	public String getPassword() {
		return password;
	}

	public void setPassword(String password) {
		this.password = password;
	}

	public Role getRole() {
		return role;
	}

	public void setRole(Role role) {
		this.role = role;
	}

	 @Override
	    public Collection<? extends GrantedAuthority> getAuthorities() {
	        return List.of(() -> role.name()); // or your custom authority
	    }

	 @Override
	    public boolean isAccountNonExpired() {
	        return true;
	    }

	    @Override
	    public boolean isAccountNonLocked() {
	        return true;
	    }

	    @Override
	    public boolean isCredentialsNonExpired() {
	        return true;
	    }

	    @Override
	    public boolean isEnabled() {
	        return true;
	    }

		public boolean isOnline() {
			return online;
		}

		public void setOnline(boolean online) {
			this.online = online;
		}


		public boolean isDeleted() {
			return deleted;
		}


		public void setDeleted(boolean deleted) {
			this.deleted = deleted;
		}

		

}
