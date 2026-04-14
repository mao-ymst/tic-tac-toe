// 1 app.jsx,index.css,main.jsx の内容をコピーする
// 1 export default //5 <--どちらがメイン関数かわからずエラーになるので消す 
// 8 親コンポーネントから各マスの値を伝える(props) 1->value

import { useState } from "react";

// 10 Squareコンポーネントがクリックされたことを記録->ｘを表示
// 16 boardからvalueプロパティを受け取る
// 19 onSquareClick 関数を Square コンポーネントの props に追加
function Square({ value, onSquareClick }) {
  // 11 Square の現在の値を stateに保存
  // -->propsがいらなくなる
  // 17 親が管轄するため子要素でのvalue,onClickが不要になる
  // const [value, setValue] = useState(null)

  // // 12 Squareがクリックされたときにその値をXに変更 それぞれが値を保存
  // function handleClick() {
  //   // 10　console.log('clicked!');
  //   setValue('X');
  // }

  return (
    <>
      {/* 6 マス目の中身をクリックでXに変更　9回書かなくていいように再利用可能なコンポーネント作成 */}
      <button
        // 18 Board コンポーネントから Square コンポーネントに関数を渡して、マス目がクリックされたときに Square にその関数を呼び出してもらう
        className="square" onClick={onSquareClick}>
        {/* // onClick={handleClick} */}
        {value}
      </button>
    </>
  );
}

{/* 3 ボタンの並び方を調整し、cssを反映させる 　//6 一旦消す
    return (
    <>
      <div className="board-row">
         2 マス(ボタン)を９個作成 　//4　同様の状態
        <button className="square">1</button>
       <button className="square">2</button>
         {/* <button className="square">3</button> 
        {/* </div>
      {/*<div className="board-row">
         {/* <button className="square">4</button>
         {/* <button className="square">5</button>
         {/* <button className="square">6</button>
       {/* </div>
      {/*<div className="board-row">
        <button className="square">7</button>
        <button className="square">8</button>
        <button className="square">9</button>
      </div> 
      </>
      */}
// 13 勝者を決めるためにboardが9つのsquareのstateを知るために親に共有のstateを宣言させて子に渡す
// 4 square->boardに関数名変更
// 32 export defaultを削除
// 36 Gameから3つのpropsを受け取り、onPlay関数でプレーヤの着手時にBoardがコールして新たな盤面の状態を伝える
function Board({ xIsNext, squares, onPlay }) {

  // 36 useStateを削除
  // // 25 現在の手番を追跡(真偽でどちらか確認)、先手がXになるように設定
  // const [xIsNext, setXIsNext] = useState(true);

  // // 14 state の親コンポーネントへのリフトアップ（持ち上げ）共通となるstate変数を宣言
  // const [squares, setSquares] = useState(Array(9).fill(null));
  // // 14 9個の要素を持つ配列を作成し、それぞれの要素を null に設定 どのマス埋まっているかも管理できる

  // 21 盤面の情報を保持する state である squares 配列を更新するためのhandleClick 関数を定義
  function handleClick(i) {
    // 28 マス目に既に X または O があるかどうかを確認し、既にある場合早期returnする
    // 30 どちらのプレーヤーが勝利したかを判定 早期returnで勝っていたら打てなくする
    if (squares[i] || calculateWinner(squares)) {
      return;
    }

    // 22 slice()で配列のコピー作成、setSquaresをコールしstateに変更があったことを知らせる
    const nextSquares = squares.slice();

    // 26 Xの番(true)かどうか条件付けで処理を決める
    if (xIsNext) {
      nextSquares[i] = "X";
    } else {
      nextSquares[i] = "O";
    }
    // 23 全てのマス(任意のマス)の内容を更新できるようにする　index 0 --> i iをhandleClickに渡す
    // 23 nextSquares[i] = "X";
    // 23 マスの状態を新しい配列に丸ごと書き換える　36
    // setSquares(nextSquares);

    // // 27 36　現在の状態とは反対の番に書き換える(手番を交互にするため) ※O->X->Oになってしまう
    // setXIsNext(!xIsNext);
    // 37 マス目クリック時ゲームがボートを更新、単一呼び出しに変換
    onPlay(nextSquares);
  }

  // 30 ゲームが終了した場合勝者を表示、ゲームが続行中の場合次の手番を表示させる
  const winner = calculateWinner(squares);
  let status;
  if (winner) {
    status = "Winner: " + winner;
  } else {
    status = "Next player: " + (xIsNext ? "X" : "O");
  }



  return (
    <>
      {/* 7 JSX構文を使用し、squareコンポーネントをレンダーさせる */}
      {/* 9 Squareコンポーネントにvalueを追加 */}
      {/* 15 Board コンポーネントは、レンダーする各 Square に props として value を渡す */}
      {/* 31 ゲームの手番or勝者の表示 */}
      <div className="status">{status}</div>
      <div className="board-row">
        {/* 20 onSquareClick プロパティをhandleClick という名前で作る関数に接続 */}
        {/* 24 マス目がクリックされると、アロー (=>) の後のコードが実行され、handleClick(0) が呼び出される仕組みにする */}
        <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
        <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
        <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
      </div>
      <div className="board-row">
        <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
        <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
        <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
      </div>
      <div className="board-row">
        <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
        <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
        <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
      </div>

    </>
  )

}

// 29 9つのマス目の配列を受け取って勝ちの判定をする
function calculateWinner(squares) {
  // 勝ちになるマスの組み合わせ
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ];

  // i=0 -> 配列の０番目[0, 1, 2],　8回確認する

  for (let i = 0; i < lines.length; i++) {
    // [a, b, c] = [0, 1, 2] linesのどれか
    const [a, b, c] = lines[i];

    // squares[a]でaのマスが空でなく、かつa,b,cで同じ記号が三つ並んでいるかを確認(つまりb,cも空でない)
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      // そろっている方の記号を返す
      return squares[a];
    }
  }

  // 特にそろってなければ続行
  return null;

}


// 32 ゲームの履歴を残す export Boardを削除 return内作成
export default function Game() {
  // 33 現在の手番と着手の履歴を管理するための state を追加
  // 49 const [xIsNext, setXIsNext] = useState(true);
  // 33 空の盤面(9つのnull)のみ記録された状態が初期値
  const [history, setHistory] = useState([Array(9).fill(null)]);
  // // 34 現在の盤面をレンダーする indexなので　一番後ろを引き出すために-1が必要
  // 48 const currentSquares = history[history.length - 1];
  // 43 現在ユーザが見ているのが何番目の着手であるのかを管理させる
  const [currentMove, setCurrentMove] = useState(0);
  // 48 今の盤面には現在選択されている着手をレンダーするようにする
  const currentSquares = history[currentMove];
// 49 xIsNext を１つにまとめる
  const xIsNext = currentMove % 2 === 0;

  // 35 ゲーム内容を更新する Boardにpropsを渡す
  function handlePlay(nextSquares) {

    // 45 過去に戻ってその盤から新しく打てるように設定　選択した手番より古い履歴を消してから新しく追加,新しい盤面を保持
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares]
    // 46 新しい履歴を保存
    setHistory(nextHistory);
    // 47 履歴の中身の数‐1をすることで最新の着手が何番目か新しい履歴の最後のindexをセットさせる
    setCurrentMove(nextHistory.length - 1);
    // 38 historyに受け取った新しい配列を保管、手番の切り替えをする 戻っても古い履歴がそのまま残る
    // 38 setHistory([...history, nextSquares]);
    // 49 setXIsNext(!xIsNext);
  }

  // 39 過去の着手に戻れるようにする
  function jumpTo(nextMove) {
    //44 今見ている着手を保存、またcurrentMoveを変更する数値が2で割り切れる偶数の場合は、xIsNextをtrueに設定しどちらの手番か計算して設定
    setCurrentMove(nextMove);
    // 49 setXIsNext(nextMove % 2 === 0);
  }

  // 40 着手のhistoryをmapで変換して、画面上のボタンを表すReact要素の配列にする
  const moves = history.map((squares, move) => {
    // squares:その時点の盤面の状態、　move:何手目かという数字　〇手目に戻る
    let description;
    if (move > 0) {
      description = 'Go to move #' + move;
    } else {
      description = 'Go to game start';
    }
    return (
      // 42 何が変更されたのかを判断するために(リストの各項目を兄弟間で区別するために、)それぞれのリスト項目に key プロパティを指定する
      <li key={move}>
        <button onClick={() => jumpTo(move)}>{description}</button>
      </li>
    )

  });


  return (
    <div className="game">
      <div className="game-board">
        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
      </div>
      <div className="game-info">
        {/* 41 movesを代入 */}
        <ol>{moves}</ol>
      </div>
    </div>

  );
}


// 三目並べをプレイできる
// プレーヤがゲームに勝ったときにそれを判定して表示する
// ゲームの進行に伴って履歴を保存する
// プレーヤがゲームの履歴を振り返り、盤面の以前のバージョンを確認できる