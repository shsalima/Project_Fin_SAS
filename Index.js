const prompt=require("prompt-sync")();

let Livres=[]
let Abonnes=[]
let Emprunt=[]


function AjouterLibre(){
    // let ID_livre=Number(prompt("Entrer id de livres qui vas ajouter :"));
    let Titre=prompt("Entrer Titre de livre qui vas ajouter :");
    let Auteur=prompt("Entrer nom et prenom  de auteur de livre qui vas ajouter :");
    let AnnePublic=Number(prompt("EntrerL'anneé de plubliciteé cette livre :"));
    // let Titre=prompt("Entrer Titre de livre qui vas ajouter :");

    Livres.push({
        id:Livres.length+1,
        Titre:Titre,
        Auteur:Auteur,
        Annee : AnnePublic,
        disponi:true

    });
    // console.table(Livres);
}
function ADDLivres(){
    let nbrLibreAdd=Number(prompt("donnez le nombre de livres qui ajouter :"));
    for(let i=0;i<=nbrLibreAdd;i++){
        AjouterLibre()
    }

   
    

}

function AfficheLivres(){
    if(Livres.length===0){
        console.log("Ne trouve Aucun livre dans la bibliothéque :")
    }
    else{

        console.table(Livres)
    }

    
}

function TrLivresTitre(){
    let TPTrie=prompt("Entrer comment trie les livres par titre (ascendant/descendant)  :").toLowerCase();
    if(TPTrie=="ascendant"){
        Livres.sort((a,b)=>a.Titre.localeCompare(b.Titre));
        console.table(Livres);
        
    }
    else if(TPTrie=="descendant"){
          Livres.sort((a,b)=>b.Titre.localeCompare(a.Titre));
        console.table(Livres);
    }
}
function  TriLivresAnn(){
     if(Livres.length===0){
        console.log("Ne trouve Aucun livre dans la bibliothéque !")
    }
    else{

        Livres.sort((a,b)=> a.Annee-b.Annee)
        console.table(Livres)
    }



}
function  ShowLivresDispo(){
       if(Livres.length===0){
        console.log("Ne trouve Aucun livre dans la bibliothéque :")
    }
    else{

        
        Livres.filter((obj)=>obj.disponi===true)
            console.table(Livres)
    }


}
function ChercherLivreId(){
    let iDCherche=Number(prompt("entrer id de livre qui vas chercher : "));
    let rsltLivre=Livres.find((obj) =>obj.id==iDCherche)
    if(!rsltLivre){
        console.log("makaun walo")
    }
    else{
        
        console.table(rsltLivre)
        }

}


function  AjouterAbonnes(){
    // let Id_Abonne=Number(prompt("entrer id de abonnée :"));
    let nom_abonne=prompt("entrer nom de abonnée :");
    let prenom_abonne=prompt("entrer prénom de abonne : ");
    let mail=prompt("entrer email de abonnée : ");

        Abonnes.push({
        iD:Abonnes.length+1,
        Nom:nom_abonne,
        prenom:prenom_abonne,
        Email : mail

    });
    console.log("rak t abonnétini m3ana merhba bik")
    // console.table(Abonnes)

}
function AfficheAbonnes(){
    if(Abonnes.length===0){
        console.log("ne trouve aucun abonneé dans la bibliothéque !")
    }
    else{
        console.table(Abonnes)
    }
}
function EnreEmprunt(){
    let livreId=Number(prompt("entrer id de livre qui vas emprunter :"));
    let abneId=Number(prompt("entrer id de abonneé qui vas emprunter le livre :"));
    let livReslt=Livres.find(obj=>obj.id===livreId)
    let idAbnne=Abonnes.find(obj=>obj.iD===abneId)
    if(!livReslt || !idAbnne){
        console.log("cette id de livre ou id de abonnée  ne trouve pas dans la bibliothéque !")

    }
    else if(livReslt.disponi===false){ 
            console.log("cette  livre déja emprunter")
        }
    else{

        livReslt.disponi=false
    Emprunt.push({
        abonneId:idAbnne.iD,
        id_livre:livReslt.id,
       
        dateEmprunt: new Date().toLocaleDateString()
        // disp
    
    
    })
    console.table(Emprunt)
    }

    }

// }

function EnreRputeDispo(){
    let LVDispo=Number(prompt("enetrer id de livre qui vas retoure dans la biblithéque : "));
    
    let resltEmpt=Livres.findIndex(obj=>obj.id=== LVDispo)
    
    if(resltEmpt===-1){
        console.log("ne trouve pas cette livre ")
        
    }
    else{
        Livres[resltEmpt].disponi = true
        Emprunt.splice(resltEmpt,1)

        console.log("livre routourné")
        console.table(Emprunt)
    }
    
    

}
function AfficherLivres_Emp_Abonne(){
    let livreAbonne=Number(prompt("Entrer id de abonneé dans cette bibliothéque : "));

    let emptAbonne=Emprunt.filter(ele=>ele.abonneId===livreAbonne)

   
   let res= emptAbonne.map(el=>{

        return Livres.find(livre=>livre.id===el.id_livre)
    })
   

    console.table( res)
}


const menu=`
        Bienvenue à Bibliothéque de Beni Mellal

----------- Menu des Option possible dans la Bibliothéque ----------

1 : Ajouter une Livre
2 : Ajouter plusieurs Livres
3 : Affiches Tout Les Livres
4 : Trier les livres par titre (ascendant/descendant) 
5 : Trier les livres par année de publication
6 : Afficher uniquement les livres disponibles
7 : Rechercher un livre par ID_livre
8 : Ajouter un abonné 
9 : Afficher tous les abonnés.
10 : Enregistrer un emprunt 
11 : Afficher les livres empruntés par un abonné donné
12 : Quitter l’application


`
console.log(menu);
while(true){
    let Option=Number(prompt("Entrer L'option :"));
    if(Option===13){
        console.log("merçi o nchofok")
        break
    }
    switch(Option){
        case 1:
            AjouterLibre();
            break;
        case 2 :
            ADDLivres();
            break;
        case 3 :
            AfficheLivres();
            break;
        case 4 :
          TrLivresTitre();
            break;
        case 5 :
            TriLivresAnn();
            break;
        case 6 :
            ShowLivresDispo();
            break;
        case 7 :
            ChercherLivreId();
            break;
        case 8 :
            AjouterAbonnes();
            break;
        case 9 :
            AfficheAbonnes();
            break;
        case 10 :
            EnreEmprunt();
            break;
        case 11 :
            EnreRputeDispo();
            break;
        case 12 :
            AfficherLivres_Emp_Abonne();
            break;
        default :
        console.log(menu);
        break;
    }
}