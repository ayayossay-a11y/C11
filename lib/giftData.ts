// Gift data used by the New Year experience.

export interface GiftData {
  recipientName?: string;
  senderName?: string;
  envelopeImage: string;
  birthdayImage: string;
  message: string;
  musicUrl?: string;
  accentColor?: string;
}

const defaultGift: GiftData = {
  recipientName: "Nadine",
  senderName: "",
  envelopeImage: "/images/envelope-aya.png",
  birthdayImage: "/images/birthday-aya.png",
  accentColor: "#fbbf24",
  musicUrl: "",
  message: `Ana 3omryyy ma 3rft abda2 message menen bas adiny aho ba2ol el gwayaa Entyy ahlaaa haga ya nadineee f haiatyyy kola7aa enty haiatyyy shokrannn bgddd 3ala kol haga shokrann 3ala enik edtiny ehtmam ana masta7e2hoshhh shokrannn bgdddd enik edtinyyy hagatt ketiraaa ana masta7e2hashh ana m3rfsh ana 3mlt ehhh hlwww 3lshan rabenaa ye3ml m3ayaaa kedaaa bgdd ba2mana m3rfsh 3mlt ehhh 3lshan yeb3atlyy wahda te8aiar haiaty 180 daraga lel ahsannn ba2manaa ba2manaaa basss hwaaa habb ye3awadny 3ala hagattt ketirrr akeed hwa lih ra2y tany bass ana sa3at basra7 m3 nafsyy w as2lo so2al hwa ana fe3lan asta7e2 nadine w M3rfshh agaweb bardoo bas akeed laaa 3lshan Entyy msh wahda tabi3iaaa enty haga ma7asaletshh msh bent 3ady zai ay wahdaa Entyy banotaaa mafishhh mena7a tanyyy w 3omry 3omryyy ma 2abelttt wahda zaiekkk kedaaaa shatoraaa zaiek w hlwwaaa awyyy w kwaisaa awyyy w mohtramaaaa gedannn w kamannnn de7ket7aaaa betwadinyyy f donya tanyaaaa ana momken akon 3mlt hagat ketir 8alat f haiatyyy kola7aa mafishhh hd m3mlsh hagat 8alat f haiaty low kanet shetima aw kanet kezba basss akeed rabenaa lih ra2yy eno ye3awadnyyy w yeb3atlyyy ahlaaaa haga f haiatyyy yeb3atlyy banotaaa momken low a3d Ma5no2 za3lan be mogarad notification mena7aaa bet5alinyyyy mabsottt awyyy b mogarad de7kaa mena7aa bet5alinyyy aktar waheddd mabsotttt fel donyaaa awel mara akon nefsyy a3ml ay haga 3lshan banotaa MERRY CHRISTMASSSSS MYYY ENDLESS LOVEEE ANDD MYY FAVORITE PRINCESSS❤️❤️❤️❤️❤️❤️❤️`,
};

export { defaultGift };
export default defaultGift;
