import BottomMenu from "../../components/BottomMenu";

import { useState, useEffect } from "react";
import styles from "./Profile.module.css";
import { useContextUser } from "../../store/context/UserContext";

function Profile() {
  const {user, updateAvatar, updatePassword} = useContextUser()

  const [preview, setPreview] = useState(user?.avatar || "https://i.pravatar.cc/150?img=32");
  
  const [newPassword, setNewPassword] = useState('')
  const [currentPassword, setCurrentPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  useEffect(() => {
  if (user?.avatar) {
    setPreview(user.avatar);
  }
}, [user]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader(); //torna base64
    reader.onloadend = () => {
      updateAvatar(reader.result);
    };
    reader.readAsDataURL(file);
};

  const handleSubmit = (e) => {
      e.preventDefault();

      if (newPassword !== confirmPassword) {
        alert("As senhas não coincidem");
        return;
      }

      if (newPassword.length < 8) {
        alert("A senha deve ter no mínimo 8 caracteres");
        return;
      }

      const success = updatePassword(currentPassword, newPassword); 

      if (!success) {
        alert("Senha atual incorreta");
        return;
      } // testa o retorno do context

      alert("Senha atualizada com sucesso");

      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        
       

        <h2 className={styles.title}>CONFIGURAÇÕES DE PERFIL</h2>

        {/* FOTO */}
        <div className={styles.box}>
          <h3>ATUALIZAR FOTO DE PERFIL</h3>

          <div className={styles.photoRow}>
            <img src={preview} alt="preview" className={styles.smallAvatar} />

            <label className={styles.uploadButton}>
              Trocar Foto
              <span>(Toque para carregar)</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                hidden
              />
            </label>
          </div>

          <p className={styles.helperText}>
            Selecione uma imagem da sua <strong>galeria</strong> ou tire uma foto.
          </p>
        </div>

        {/* SENHA */}
        <form className={styles.boxPassword} onSubmit={handleSubmit}>
          <h3>SEGURANÇA E ACESSO</h3>

          <label>Senha Atual</label>
          <input
            type="password"
            placeholder="Digite sua senha atual"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
          />

          <label>Nova Senha</label>
          <input
            type="password"
            placeholder="Mínimo 8 caracteres"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />

          <label>Confirmar Nova Senha</label>
          <input
            type="password"
            placeholder="Repita a nova senha"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          <button type="submit" className={styles.submitButton}>
            Atualizar Senha
          </button>
        </form>

       

      </div>
      <BottomMenu />
    </div>
  );
}

export default Profile;