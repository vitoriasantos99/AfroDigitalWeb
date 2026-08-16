package afrodigital.controller;

import afrodigital.model.Agendamento;
import afrodigital.repository.AgendamentoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/agendamentos")
@CrossOrigin(origins = "*")
public class AgendamentoController {

    @Autowired
    private AgendamentoRepository agendamentoRepository;

    @GetMapping
    public List<Agendamento> listar() {
        return agendamentoRepository.findAll();}

    @GetMapping("/{id}")
    public Agendamento buscarPorId(@PathVariable Integer id) {
        return agendamentoRepository.findById(id).orElse(null);}

    @PostMapping
    public Agendamento cadastrar(@RequestBody Agendamento agendamento) {
        return agendamentoRepository.save(agendamento);}

    @PutMapping("/{id}")
    public Agendamento atualizar(@PathVariable Integer id, @RequestBody Agendamento agendamento) {
        agendamento.setId(id);
        return agendamentoRepository.save(agendamento);}

    @DeleteMapping("/{id}")
    public void excluir(@PathVariable Integer id) {
        agendamentoRepository.deleteById(id);}
}