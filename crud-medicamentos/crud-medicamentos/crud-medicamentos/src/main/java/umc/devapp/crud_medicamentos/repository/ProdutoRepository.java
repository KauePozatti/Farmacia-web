package umc.devapp.crud_medicamentos.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import umc.devapp.crud_medicamentos.entity.ProdutoEntity;

public interface ProdutoRepository extends JpaRepository<ProdutoEntity,Integer> {
}
