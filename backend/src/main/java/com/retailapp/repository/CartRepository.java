package com.retailapp.repository;

import com.retailapp.model.CartItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CartRepository extends JpaRepository<CartItem, Long> {
	List<CartItem> findByUsernameOrderByIdAsc(String username);

	Optional<CartItem> findByUsernameAndProductId(String username, Long productId);

	void deleteByUsernameAndId(String username, Long id);

	void deleteByUsername(String username);
}
