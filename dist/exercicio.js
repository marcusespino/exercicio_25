"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
var Aluno = /*#__PURE__*/_createClass(function Aluno(nome, nota) {
  _classCallCheck(this, Aluno);
  this.nome = nome;
  this.nota = nota;
});
var Turma = /*#__PURE__*/function () {
  function Turma() {
    _classCallCheck(this, Turma);
    this.alunos = [];
  }
  return _createClass(Turma, [{
    key: "adicionarAluno",
    value: function adicionarAluno(nome, nota) {
      var aluno = new Aluno(nome, nota);
      this.alunos.push(aluno);
    }
  }, {
    key: "alunosAprovados",
    value: function alunosAprovados() {
      return this.alunos.filter(function (aluno) {
        return aluno.nota >= 6;
      });
    }
  }]);
}(); // ---------- Uso do código ----------
var turma = new Turma();
turma.adicionarAluno('Ana', 8);
turma.adicionarAluno('Bruno', 5);
turma.adicionarAluno('Carlos', 6);
turma.adicionarAluno('Daniela', 9);
turma.adicionarAluno('Eduardo', 4);
var aprovados = turma.alunosAprovados();
console.log(aprovados);