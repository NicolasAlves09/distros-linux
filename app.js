'use strict';
const PM={
apt:{n:'APT',c:[['Atualizar lista de pacotes','sudo apt update'],['Atualizar o sistema','sudo apt upgrade'],['Instalar pacote','sudo apt install pacote'],['Remover pacote','sudo apt remove pacote'],['Buscar pacote','apt search termo'],['Ver detalhes de um pacote','apt show pacote'],['Remover dependências órfãs','sudo apt autoremove'],['Instalar arquivo .deb','sudo apt install ./arquivo.deb']]},
dnf:{n:'DNF',c:[['Verificar atualizações','sudo dnf check-update'],['Atualizar o sistema','sudo dnf upgrade'],['Instalar pacote','sudo dnf install pacote'],['Remover pacote','sudo dnf remove pacote'],['Buscar pacote','dnf search termo'],['Ver detalhes de um pacote','dnf info pacote'],['Remover dependências órfãs','sudo dnf autoremove'],['Instalar arquivo .rpm','sudo dnf install ./arquivo.rpm']]},
pacman:{n:'Pacman',c:[['Sincronizar e atualizar tudo','sudo pacman -Syu'],['Instalar pacote','sudo pacman -S pacote'],['Remover pacote e dependências','sudo pacman -Rns pacote'],['Buscar pacote','pacman -Ss termo'],['Ver detalhes de um pacote','pacman -Si pacote'],['Listar pacotes instalados','pacman -Q'],['Remover órfãos','sudo pacman -Rns $(pacman -Qdtq)'],['Limpar cache de pacotes','sudo pacman -Sc']]},
zypper:{n:'Zypper',c:[['Atualizar repositórios','sudo zypper refresh'],['Atualizar pacotes (Leap)','sudo zypper update'],['Atualizar tudo (Tumbleweed)','sudo zypper dup'],['Instalar pacote','sudo zypper install pacote'],['Remover pacote','sudo zypper remove pacote'],['Buscar pacote','zypper search termo'],['Ver detalhes de um pacote','zypper info pacote'],['Listar repositórios','zypper repos']]}
};
const SYS=[['Versão da distro','cat /etc/os-release'],['Versão do kernel','uname -r'],['Uso de disco','df -h'],['Uso de memória','free -h'],['Endereços de rede','ip a'],['Processos em tempo real','top'],['Status de um serviço','systemctl status serviço'],['Ativar serviço no boot e iniciar','sudo systemctl enable --now serviço'],['Logs do boot atual','journalctl -b'],['Criar usuário','sudo useradd -m -s /bin/bash usuario'],['Mudar permissões','chmod 755 arquivo'],['Buscar arquivo','find / -name "arquivo" 2>/dev/null'],['Instalar app Flatpak','flatpak install flathub org.videolan.VLC']];
const APPS=[['Firefox','Navegador','firefox'],['LibreOffice','Suíte de escritório','libreoffice'],['VLC','Player de mídia','vlc'],['GIMP','Edição de imagens','gimp'],['OBS Studio','Gravação e streaming','obs-studio'],['Git','Controle de versão','git'],['htop','Monitor de processos','htop'],['Steam','Jogos','steam']];
const D=[
{id:'ubuntu',nome:'Ubuntu',cor:'#E95420',base:'Debian',pm:'apt',lanc:'LTS a cada 2 anos',de:'GNOME',tag:'A porta de entrada mais popular',
desc:'Mantida pela Canonical, tem a maior comunidade e o suporte de hardware e software mais amplo. Boa para desktop, nuvem e servidores.',
cmds:[['Ativar firewall','sudo ufw enable'],['Instalar codecs e fontes','sudo apt install ubuntu-restricted-extras'],['Instalar app Snap','sudo snap install nome'],['Atualizar versão da distro','sudo do-release-upgrade'],['Adicionar PPA','sudo add-apt-repository ppa:usuario/ppa']],
cfg:[['Rede em servidores','Configurada pelo Netplan, em arquivos YAML.','/etc/netplan/*.yaml'],['Aplicar rede','Depois de editar o YAML.','sudo netplan apply'],['Drivers de vídeo','Instala o driver recomendado.','sudo ubuntu-drivers autoinstall']],
dest:['Snap Store','Ubuntu Software','Firefox','LibreOffice'],
info:['Versões LTS têm 5 anos de suporte padrão.','Usa Snap por padrão, além de APT e Flatpak.','Ótima documentação e muitos tutoriais na web.']},
{id:'debian',nome:'Debian',cor:'#A80030',base:'Independente',pm:'apt',lanc:'Stable a cada ~2 anos',de:'GNOME (padrão)',tag:'Estabilidade acima de tudo',
desc:'Projeto comunitário que serve de base para Ubuntu, Mint e Kali. Pacotes bem testados e ciclo conservador, ideal para servidores e quem quer sistema previsível.',
cmds:[['Dar sudo ao usuário (como root)','usermod -aG sudo usuario'],['Atualização completa','sudo apt full-upgrade'],['Instalar do backports','sudo apt install -t bookworm-backports pacote'],['Reconfigurar pacote','sudo dpkg-reconfigure pacote'],['Listar pacotes instalados','dpkg -l']],
cfg:[['Repositórios','Edite para habilitar contrib, non-free e non-free-firmware.','/etc/apt/sources.list'],['Locale','Configurar idioma do sistema.','sudo dpkg-reconfigure locales'],['Rede','Arquivo de interfaces (ou NetworkManager).','/etc/network/interfaces']],
dest:['APT','Synaptic','Firefox ESR','LibreOffice'],
info:['O sudo pode não vir instalado: use su - e instale com apt install sudo.','Há três ramos: stable, testing e unstable (sid).','Firmware proprietário vem em non-free-firmware.']},
{id:'mint',nome:'Linux Mint',cor:'#3E9B4F',base:'Ubuntu',pm:'apt',lanc:'Segue as LTS do Ubuntu',de:'Cinnamon, MATE ou Xfce',tag:'Familiar para quem vem do Windows',
desc:'Visual tradicional, codecs já incluídos e ferramentas gráficas próprias. Não usa Snap por padrão, o que agrada quem prefere simplicidade.',
cmds:[['Gerenciador de atualizações','mintupdate'],['Criar snapshot (Timeshift)','sudo timeshift --create'],['Instalar Flatpak app','flatpak install flathub nome.do.App'],['Atualizar pelo terminal','sudo apt update && sudo apt upgrade']],
cfg:[['Drivers','Abra o Gerenciador de Drivers no menu para instalar drivers de vídeo e Wi-Fi.','mintdrivers'],['Backups','Configure o Timeshift logo após instalar.','sudo apt install timeshift'],['Aparência','Use Configurações do sistema > Temas.','']],
dest:['Timeshift','Gerenciador de Software','Warpinator','Xed'],
info:['A edição Cinnamon é a principal; Xfce é a mais leve.','Bloqueia o Snap por padrão.','Excelente para primeiro contato com Linux.']},
{id:'fedora',nome:'Fedora',cor:'#3C6EB4',base:'Independente (Red Hat)',pm:'dnf',lanc:'~6 meses',de:'GNOME',tag:'Novidades com polimento',
desc:'Patrocinada pela Red Hat, entrega software recente e testa tecnologias que depois chegam ao RHEL. Muito usada por desenvolvedores.',
cmds:[['Habilitar RPM Fusion free','sudo dnf install https://mirrors.rpmfusion.org/free/fedora/rpmfusion-free-release-$(rpm -E %fedora).noarch.rpm'],['Atualizar firmware','sudo fwupdmgr update'],['Instalar grupo de pacotes','sudo dnf group install "Development Tools"'],['Ver histórico do DNF','dnf history'],['Status do SELinux','getenforce']],
cfg:[['Downloads mais rápidos','Adicione ao arquivo de configuração do DNF.','max_parallel_downloads=10  # em /etc/dnf/dnf.conf'],['Firewall','Gerenciado pelo firewalld.','sudo firewall-cmd --list-all'],['Nome da máquina','Altera o hostname.','sudo hostnamectl set-hostname nome']],
dest:['GNOME Software','Toolbox','Podman','Wayland por padrão'],
info:['Cada versão recebe suporte por cerca de 13 meses.','Codecs proprietários exigem RPM Fusion.','Há variantes Spins (KDE, Xfce) e Atomic (Silverblue).']},
{id:'arch',nome:'Arch Linux',cor:'#1793D1',base:'Independente',pm:'pacman',lanc:'Rolling release',de:'Nenhum (você escolhe)',tag:'Você monta o sistema',
desc:'Minimalista e atualizada continuamente. A instalação é manual ou via archinstall, e a Arch Wiki é referência para todo o mundo Linux.',
cmds:[['Instalar via script guiado','archinstall'],['Atualizar espelhos','sudo reflector --country Brazil --sort rate --save /etc/pacman.d/mirrorlist'],['Instalar yay (AUR)','git clone https://aur.archlinux.org/yay.git && cd yay && makepkg -si'],['Instalar pacote do AUR','yay -S pacote'],['Gerar fstab','genfstab -U /mnt >> /mnt/etc/fstab']],
cfg:[['Pacman mais agradável','Descomente Color e ParallelDownloads.','/etc/pacman.conf'],['Idioma','Defina LANG e gere o locale.','sudo locale-gen'],['Gerenciador de boot','Instale GRUB ou systemd-boot.','sudo grub-mkconfig -o /boot/grub/grub.cfg']],
dest:['AUR','Arch Wiki','archinstall','systemd-boot'],
info:['Leia as notícias em archlinux.org antes de grandes atualizações.','Evite atualizar parcialmente (não use -Sy sozinho).','Exige mais conhecimento, mas ensina muito.']},
{id:'manjaro',nome:'Manjaro',cor:'#35BF5C',base:'Arch',pm:'pacman',lanc:'Rolling com atraso de testes',de:'KDE, GNOME ou Xfce',tag:'Arch com instalador amigável',
desc:'Traz a base do Arch com instalador gráfico, detecção de drivers e repositórios próprios, que seguram pacotes por alguns dias para testes.',
cmds:[['Instalar via Pamac','sudo pamac install pacote'],['Escolher espelhos rápidos','sudo pacman-mirrors --fasttrack 5 && sudo pacman -Syyu'],['Listar kernels','mhwd-kernel -l'],['Instalar kernel','sudo mhwd-kernel -i linux612'],['Instalar driver proprietário','sudo mhwd -a pci nonfree 0300']],
cfg:[['AUR','Habilite o AUR nas preferências do Pamac.','pamac-manager'],['Kernel','Mantenha um kernel LTS de reserva.','mhwd-kernel -l'],['Pacotes de idioma','Instalação de pacotes de idioma.','sudo pamac install manjaro-pt-br-i18n']],
dest:['Pamac','MHWD','Manjaro Settings','Layout Matcher'],
info:['Misturar pacotes do AUR e dos repositórios exige cuidado.','Os repositórios são próprios, não os do Arch.','Boa opção de rolling para quem quer menos trabalho.']},
{id:'opensuse',nome:'openSUSE',cor:'#73BA25',base:'Independente (SUSE)',pm:'zypper',lanc:'Leap (fixa) ou Tumbleweed (rolling)',de:'KDE ou GNOME',tag:'Ferramentas poderosas e snapshots',
desc:'Duas linhas: Leap, estável, e Tumbleweed, sempre atualizada. Destaca-se pelo YaST e por snapshots Btrfs integrados ao boot.',
cmds:[['Instalar padrão (pattern)','sudo zypper install -t pattern devel_basis'],['Instalar codecs (Packman)','sudo zypper install opi && opi codecs'],['Listar snapshots','sudo snapper list'],['Reverter snapshot','sudo snapper rollback número'],['Abrir YaST','sudo yast2']],
cfg:[['Configuração central','YaST cuida de rede, particionamento e serviços.','sudo yast2'],['Firewall','Gerenciado pelo firewalld.','sudo firewall-cmd --list-all'],['Boot com snapshots','Recurso do GRUB com Btrfs.','sudo grub2-mkconfig -o /boot/grub2/grub.cfg']],
dest:['YaST','Snapper','OBS (build)','Btrfs padrão'],
info:['Use zypper dup apenas no Tumbleweed.','Ótima para quem gosta de ferramentas gráficas completas.','Faça snapshots antes de atualizações grandes.']},
{id:'pop',nome:'Pop!_OS',cor:'#48B9C7',base:'Ubuntu',pm:'apt',lanc:'Acompanha as LTS do Ubuntu',de:'COSMIC',tag:'Pensada para jogos e criação',
desc:'Criada pela System76, vem com imagem própria para GPUs NVIDIA, gerenciamento de gráficos híbridos e organização de janelas em mosaico.',
cmds:[['Atualização completa','sudo apt full-upgrade'],['Trocar modo gráfico','system76-power graphics hybrid'],['Ver modo atual','system76-power graphics'],['Perfil de energia','system76-power profile performance'],['Atualizar firmware','sudo fwupdmgr update']],
cfg:[['GPU híbrida','Escolha integrada, híbrida ou NVIDIA e reinicie.','system76-power graphics nvidia'],['Mosaico de janelas','Ative nas Configurações do desktop.',''],['Steam','Instalação direta pelo repositório.','sudo apt install steam']],
dest:['Pop!_Shop','System76 Power','Tiling nativo','Imagem NVIDIA'],
info:['Boa para notebooks com GPU dedicada.','Usa Flatpak como fonte principal na loja.','O desktop COSMIC é escrito em Rust.']},
{id:'kali',nome:'Kali Linux',cor:'#367BF0',base:'Debian',pm:'apt',lanc:'Rolling (kali-rolling)',de:'Xfce',tag:'Testes de segurança autorizados',
desc:'Distro da OffSec com centenas de ferramentas de pentest, análise forense e engenharia reversa. Use somente em ambientes em que você tem autorização.',
cmds:[['Atualização completa','sudo apt full-upgrade'],['Instalar kit padrão de ferramentas','sudo apt install kali-linux-default'],['Mapear portas (rede própria)','nmap -sV 192.168.0.1'],['Capturar tráfego','sudo wireshark'],['Ver interfaces de rede','ip a']],
cfg:[['Usuário padrão','Em instalações novas, o usuário é criado no setup.',''],['Metapacotes','Instale somente a categoria desejada.','sudo apt install kali-tools-web'],['Máquina virtual','Imagens prontas para VirtualBox e VMware.','']],
dest:['Nmap','Wireshark','Burp Suite','Metasploit'],
info:['Não é indicada como sistema do dia a dia.','Rodar em VM ou live USB é comum.','Teste apenas redes e sistemas seus ou com permissão.']},
{id:'alma',nome:'AlmaLinux',cor:'#0F4266',base:'Compatível com RHEL',pm:'dnf',lanc:'Maior a cada ~3 anos',de:'Servidor (sem GUI) ou GNOME',tag:'Servidor corporativo sem custo',
desc:'Distro comunitária e gratuita, binariamente compatível com o RHEL. É uma das sucessoras do CentOS para servidores de produção.',
cmds:[['Habilitar EPEL','sudo dnf install epel-release'],['Habilitar repositório CRB','sudo dnf config-manager --set-enabled crb'],['Liberar porta no firewall','sudo firewall-cmd --permanent --add-service=http && sudo firewall-cmd --reload'],['Status do SELinux','getenforce'],['Instalar Apache','sudo dnf install httpd']],
cfg:[['SELinux','Mantenha em Enforcing e ajuste políticas.','sudo setsebool -P httpd_can_network_connect 1'],['Rede','Configuração via NetworkManager.','nmcli connection show'],['Atualizações automáticas','Instalar o dnf-automatic.','sudo dnf install dnf-automatic']],
dest:['Cockpit','firewalld','SELinux','EPEL'],
info:['Suporte longo por ciclo (cerca de 10 anos).','Cockpit oferece painel web: systemctl enable --now cockpit.socket.','Ideal para quem vai trabalhar com ambientes RHEL.']}
];
const $=s=>document.querySelector(s);
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let atual=D[0],aba='cmds';
function cmd([d,c]){return `<div class="cmd"><span>${esc(d)}</span><code>${esc(c)}</code><button type="button" data-copy="${esc(c)}">Copiar</button></div>`}
function pkg(a,pm){let p=a[2];if(pm==='pacman'&&p==='libreoffice')p='libreoffice-fresh';return `${PM[pm].c[2][1].replace('pacote',p)}`}
function ins(pm){return PM[pm].c.find(x=>x[0].startsWith('Instalar pacote'))[1]}
function render(){
 const d=atual;document.documentElement.style.setProperty('--c',d.cor);
 document.querySelectorAll('.side button').forEach(b=>b.setAttribute('aria-current',b.dataset.id===d.id));
 const tabs=[['cmds','Comandos'],['apps','Aplicativos'],['cfg','Configurações'],['info','Informações']];
 let h=`<h2>${esc(d.nome)}</h2><p class="lead">${esc(d.desc)}</p><ul class="chips"><li>Base: ${esc(d.base)}</li><li>Pacotes: ${PM[d.pm].n}</li><li>Lançamento: ${esc(d.lanc)}</li><li>Desktop: ${esc(d.de)}</li></ul>`;
 h+=`<div class="tabs" role="tablist">${tabs.map(([k,n])=>`<button role="tab" data-aba="${k}" aria-selected="${k===aba}">${n}</button>`).join('')}</div>`;
 if(aba==='cmds'){
  h+=`<input class="find" id="find" type="search" placeholder="Filtrar comandos (ex.: instalar, firewall, rede)" aria-label="Filtrar comandos"><div id="cmdlist">`;
  h+=`<h3>Gerenciador de pacotes (${PM[d.pm].n})</h3>`+PM[d.pm].c.map(cmd).join('');
  h+=`<h3>Específicos do ${esc(d.nome)}</h3>`+d.cmds.map(cmd).join('');
  h+=`<h3>Sistema (em qualquer distro)</h3>`+SYS.map(cmd).join('')+`</div><p id="vazio" hidden>Nenhum comando encontrado. Tente outro termo.</p>`;
 }
 if(aba==='apps'){
  h+=`<h3>Instalação rápida</h3><ul class="grid">${APPS.map(a=>`<li><b>${a[0]}</b><small>${a[1]}</small><br><code>${esc(ins(d.pm).replace('pacote',(d.pm==='pacman'&&a[2]==='libreoffice')?'libreoffice-fresh':a[2]))}</code></li>`).join('')}</ul>`;
  h+=`<h3>Destaques desta distro</h3><ul class="grid">${d.dest.map(x=>`<li><b>${esc(x)}</b></li>`).join('')}</ul>`;
 }
 if(aba==='cfg') h+=d.cfg.map(([t,tx,c])=>`<h3>${esc(t)}</h3><p class="note">${esc(tx)}</p>${c?cmd(['',c]):''}`).join('');
 if(aba==='info') h+=`<h3>O que saber antes de usar</h3><ul class="info">${d.info.map(i=>`<li>${esc(i)}</li>`).join('')}</ul>`;
 $('#manual').innerHTML=h;
}
$('#lista').innerHTML=D.map(d=>`<li><button type="button" data-id="${d.id}" style="--c:${d.cor}">${esc(d.nome)}<small>${esc(d.tag)}</small></button></li>`).join('');
function abrir(id){atual=D.find(d=>d.id===id)||D[0];aba='cmds';render();}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.id){abrir(b.dataset.id);if(innerWidth<821)$('#manual').scrollIntoView();}
 else if(b.dataset.aba){aba=b.dataset.aba;render();}
 else if(b.dataset.copy){navigator.clipboard?.writeText(b.dataset.copy).then(()=>{b.textContent='Copiado';setTimeout(()=>b.textContent='Copiar',1200)});}
 else if(b.dataset.open){abrir(b.dataset.open);$('#manual').scrollIntoView();}
});
document.addEventListener('input',e=>{
 if(e.target.id!=='find')return;const q=e.target.value.toLowerCase();let n=0;
 document.querySelectorAll('#cmdlist .cmd').forEach(r=>{const ok=r.textContent.toLowerCase().includes(q);r.hidden=!ok;if(ok)n++});
 document.querySelectorAll('#cmdlist h3').forEach(h=>{let el=h.nextElementSibling,v=false;while(el&&el.tagName!=='H3'){if(!el.hidden)v=true;el=el.nextElementSibling}h.hidden=!v});
 $('#vazio').hidden=n>0;
});
/* Formulário: envia ao PHP e mostra a recomendação */
const form=$('#form'),st=$('#status');
form.addEventListener('submit',async e=>{
 e.preventDefault();st.className='';
 const f=new FormData(form),erros=[];
 if((f.get('nome')||'').trim().length<2)erros.push('informe seu nome');
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.get('email')||''))erros.push('informe um e-mail válido');
 for(const k of['nivel','uso','hardware','preferencia'])if(!f.get(k))erros.push('responda "'+k+'"');
 if(erros.length){st.className='err';st.textContent='Corrija: '+erros.join(', ')+'.';return;}
 const btn=form.querySelector('button');btn.disabled=true;st.textContent='Enviando...';
 try{
  const r=await fetch('api/contato.php',{method:'POST',body:f});
  const j=await r.json();
  if(!r.ok||!j.ok)throw new Error((j.erros||['Falha ao enviar.']).join(' '));
  st.textContent='Pedido #'+j.id+' registrado.';
  const d=D.find(x=>x.id===j.distro)||D[0];
  const r2=$('#resultado');r2.style.setProperty('--c',d.cor);r2.hidden=false;
  r2.innerHTML=`<h3>Recomendação: ${esc(d.nome)}</h3><p>${esc(j.motivo)}</p><button type="button" data-open="${d.id}">Abrir manual do ${esc(d.nome)}</button>`;
  form.reset();
 }catch(err){st.className='err';st.textContent=err.message==='Failed to fetch'?'Servidor PHP indisponível. Rode: php -S localhost:8000':err.message;}
 btn.disabled=false;
});
render();
