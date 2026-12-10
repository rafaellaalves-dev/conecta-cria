
package conectacria.service;

import conectacria.model.Usuario;
import conectacria.repository.UsuarioRepository;

import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.List;

@Service
public class UsuarioService {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;

    public UsuarioService(
            UsuarioRepository usuarioRepository,
            PasswordEncoder passwordEncoder) {

        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // Cadastrar usuário
    public Usuario cadastrar(Usuario usuario) {

        usuario.setSenha(
            passwordEncoder.encode(usuario.getSenha())
        );

        return usuarioRepository.save(usuario);
    }

    // Login
    public Usuario autenticar(String email, String senha) {

        Usuario usuario = usuarioRepository.findByEmail(email)
                .orElse(null);

        if (usuario == null) {
            return null;
        }

        boolean senhaCorreta = passwordEncoder.matches(
            senha,
            usuario.getSenha()
        );

        if (!senhaCorreta) {
            return null;
        }

        return usuario;
    }

    // Listar todos os usuários
    public List<Usuario> listarTodos() {
        return usuarioRepository.findAll();
    }

    // Buscar usuário pelo ID
    public Usuario buscarPorId(Long id) {
        return usuarioRepository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Usuário não encontrado"));
    }

    // Atualizar usuário
    public Usuario atualizar(Long id, Usuario dados) {

        Usuario usuario = buscarPorId(id);

        usuario.setNome(dados.getNome());
        usuario.setEmail(dados.getEmail());
        usuario.setTipo(dados.getTipo());

        if (dados.getSenha() != null &&
            !dados.getSenha().isBlank()) {

            usuario.setSenha(
                passwordEncoder.encode(dados.getSenha())
            );
        }

        return usuarioRepository.save(usuario);
    }

    // Excluir usuário
    public void excluir(Long id) {
        Usuario usuario = buscarPorId(id);
        usuarioRepository.delete(usuario);
    }
}
