package umc.devapp.crud_medicamentos.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name= "produtos")
public class ProdutoEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    @Column(name="produto")
    private String produto;
    @Column(name="fabricante")
    private String fabricante;
    @Column(name="estoque")
    private int estoque;
    @Column(name="valor")
    private double valor;
}
