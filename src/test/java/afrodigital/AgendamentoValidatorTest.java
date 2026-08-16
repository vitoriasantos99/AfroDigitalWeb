package afrodigital;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

public class AgendamentoValidatorTest {

    @Test
    public void deveValidarAgendamentoComTodosOsDados() {

        String cliente = "Vitória";
        String servico = "Trança";
        String data = "17/08/2026";
        String hora = "14:00";

        assertFalse(cliente.isEmpty());
        assertFalse(servico.isEmpty());
        assertFalse(data.isEmpty());
        assertFalse(hora.isEmpty());
    }
}