package umc.devapp.crud_medicamentos.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import umc.devapp.crud_medicamentos.entity.ProdutoEntity;
import umc.devapp.crud_medicamentos.repository.ProdutoRepository;

import java.util.List;
import java.util.Optional;

@Service
public class ProdutoService {

    @Autowired
    ProdutoRepository produtoRepository;

    public List<ProdutoEntity> getAllProdutosService(){
        List<ProdutoEntity> produtos = produtoRepository.findAll();
        return produtos;
    }
    public Optional<ProdutoEntity> getProdutosService(Integer id){
        return produtoRepository.findById(id);
    }
    public ProdutoEntity insertProdutoService(ProdutoEntity produto){
        return produtoRepository.save(produto);
    }
    public void deleteProdutoByIdService(Integer id){
        produtoRepository.deleteById(id);
    }
    public ProdutoEntity updateProdutoService(ProdutoEntity produto){
        ProdutoEntity updatedProduto = produtoRepository.findById(produto.getId()).get();
        updatedProduto = produto;
        return produtoRepository.save(updatedProduto);
    }
}
