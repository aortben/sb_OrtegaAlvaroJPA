package com.OrtegaAlvaro.ClinicaVeterinaria.config;

import com.OrtegaAlvaro.ClinicaVeterinaria.repositories.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DbDumpRunner implements CommandLineRunner {

    private final UsuarioRepository usuarioRepository;

    @Override
    public void run(String... args) {
        System.out.println("========== DB DUMP START ==========");
        usuarioRepository.findAll()
                .forEach(u -> System.out.println("User: " + u.getEmail() + " | PassHash: " + u.getPassword()));
        System.out.println("=========== DB DUMP END ===========");
    }
}
