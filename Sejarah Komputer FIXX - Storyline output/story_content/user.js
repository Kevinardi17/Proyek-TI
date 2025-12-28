function ExecuteScript(strId)
{
  switch (strId)
  {
      case "6c2i3VZts2z":
        Script1();
        break;
  }
}

function Script1()
{
  var audio = document.getElementById('bgSongku');
audio.src="musikbg.mp3";
audio.load();
audio.play();
audio.volume=0.3;
}

