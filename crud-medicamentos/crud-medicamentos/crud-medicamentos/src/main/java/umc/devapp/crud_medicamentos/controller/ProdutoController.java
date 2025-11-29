package umc.devapp.crud_medicamentos.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import umc.devapp.crud_medicamentos.entity.ProdutoEntity;
import umc.devapp.crud_medicamentos.service.ProdutoService;

import java.util.List;
import java.util.Optional;

@RestController
public class ProdutoController {

    @Autowired
    ProdutoService produtoService;

    // retorna lista com os medicamentos
    @GetMapping("/produtos")
    public ResponseEntity<List<ProdutoEntity>> getAllProdutos(){
        List<ProdutoEntity> produtos = produtoService.getAllProdutosService();
        return ResponseEntity.ok(produtos);
    }
    // retorna o medicamento cujo id é informado
    @GetMapping("/produtos/{id}")
    public ResponseEntity<Optional<ProdutoEntity>> getProdutoService(@PathVariable Integer id){
        Optional<ProdutoEntity>produtos = produtoService.getProdutosService(id);
        return ResponseEntity.ok(produtos);
    }
    // insere medicamento na base de dados
    @PostMapping("/produtos/add")
    public ResponseEntity<ProdutoEntity> addProdutoService(@RequestBody ProdutoEntity produto){
        ProdutoEntity newProduto = produtoService.insertProdutoService(produto);
        return new ResponseEntity<>(newProduto, HttpStatus.CREATED);
    }
    // atualiza medicamento na base de dados
    @PutMapping("/produtos/update")
    public ResponseEntity<ProdutoEntity> updateProdutoEntity(@RequestBody ProdutoEntity produto){
        ProdutoEntity updatedProduto = produtoService.updateProdutoService(produto);
        return ResponseEntity.ok(updatedProduto);
    }
    // deleta medicamento cujo id é informado
    @DeleteMapping("/produtos/delete/{id}")
    public ResponseEntity<Void> deleteProdutoService(@PathVariable Integer id){
        produtoService.deleteProdutoByIdService(id);
        return ResponseEntity.noContent().build();
    }
}
