// Chart.js v3.9.1
/*!
 * Chart.js v3.9.1
 * https://www.chartjs.org
 * (c) 2022 Chart.js Contributors
 * Released under the MIT License
 */
!(function (t, e) {
  "object" == typeof exports && "undefined" != typeof module
    ? (module.exports = e())
    : "function" == typeof define && define.amd
    ? define(e)
    : ((t = "undefined" != typeof globalThis ? globalThis : t || self).Chart =
        e());
})(this, function () {
  "use strict";
  function t(t) {
    return t instanceof CanvasGradient || t instanceof CanvasPattern;
  }
  function e(e) {
    return t(e)
      ? e
      : ((t = (t = e).length ? t : [r, t, r]),
        (r = "rgba(" + t.map((t) => Math.floor(255 * t)).join(",") + ")"));
    var r, t;
  }
  function i(t, e) {
    return (
      void 0 === t && (t = 0),
      void 0 === e && (e = t + 1),
      { rand: Math.random, min: t, max: e }
    );
  }
  function n(t, e, i) {
    return (
      void 0 === i && (i = 255),
      (t = 0),
      (e = e.length ? e : [r, e, r]),
      void 0 === (i = i) && (i = 255),
      (r = e[0] / 255),
      (n = e[1] / 255),
      (o = e[2] / 255),
      (a = Math.max(r, n, o)),
      (s = Math.min(r, n, o)),
      (l = (a + s) / 2),
      (a !== s &&
        ((c = a - s),
        (u = l > 0.5 ? c / (2 - a - s) : c / (a + s)),
        (d =
          a === r
            ? (n - o) / c + (n < o ? 6 : 0)
            : a === n
            ? (o - r) / c + 2
            : (r - n) / c + 4),
        (d *= 60)),
      [d, 100 * u, 100 * l, i]));
    var r, n, o, a, s, l, c, u, d;
  }
  function o(t, e, i) {
    return (
      void 0 === i && (i = 255),
      (t = 0),
      (e = e.length ? e : [r, e, r]),
      void 0 === (i = i) && (i = 255),
      (r = e[0] / 255),
      (n = e[1] / 255),
      (o = e[2] / 255),
      [255 * Math.min(r, n, o), 255 * (1 - Math.max(r, n, o)), i]);
    var r, n, o;
  }
  function a(t, e) {
    return Array.isArray(e) ? t(e) : "string" == typeof e ? t(e.split("")) : e;
  }
  function s(t, e) {
    return (
      void 0 === t && (t = 0),
      void 0 === e && (e = t + 1),
      Math.round(t + Math.random() * (e - t))
    );
  }
  function l(t, e, i) {
    return (
      void 0 === e && (e = 0),
      void 0 === i && (i = 1),
      t < e ? e : t > i ? i : t
    );
  }
  function c(t) {
    return +t > -1e-8 && +t < 1e-8;
  }
  function u(t, e, i, n) {
    return (
      void 0 === i && (i = 0.5),
      (t = Math.pow(t, n = void 0 === n ? 1 : n)),
      (e = Math.pow(e, n)),
      Math.pow(i * t + (1 - i) * e, 1 / n)
    );
  }
  function d(t) {
    return Math.round(255 * t) / 255;
  }
  function h(t) {
    return (
      (t = +t),
      t < 1e-14 ? 0 : t > 0.999999999999999 ? 1 : t
    );
  }
  function f(t, e, i) {
    return Math.max(Math.min(t, i), e);
  }
  function g(t) {
    return (t % 360 + 360) % 360;
  }
  function p(t) {
    return 100 * (t / 255);
  }
  function m(t) {
    return 255 * (t / 100);
  }
  function x(t) {
    return {
      r: 255 * (t & 255) / 255,
      g: 255 * ((t >> 8) & 255) / 255,
      b: 255 * ((t >> 16) & 255) / 255,
      a: 255 * ((t >> 24) & 255) / 255
    };
  }
  function b(t) {
    return parseInt(t, 16);
  }
  function _(t) {
    return t.toString(16).padStart(2, "0");
  }
  function y(t) {
    return Math.round(1e5 * t) / 1e5;
  }
  function v(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function w(t) {
    return "#" + t.map((t) => _(Math.round(255 * t))).join("");
  }
  function M(t) {
    return t.map((t) => _(Math.round(255 * t))).join("");
  }
  function k(t) {
    return t.map((t) => Math.round(255 * t));
  }
  function S(t) {
    return t.map((t) => Math.round(100 * t));
  }
  function P(t) {
    return t.map((t) => Math.round(360 * t));
  }
  function D(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function C(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function T(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function A(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function F(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function I(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function O(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function R(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function L(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function E(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function N(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function z(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function B(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function W(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function V(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function H(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function j(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function U(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function q(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Y(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function G(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function X(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function K(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Z(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Q(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function J(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function $(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function tt(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function et(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function it(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function nt(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ot(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function at(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function st(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function lt(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ct(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ut(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function dt(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ht(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ft(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function gt(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function pt(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function mt(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function xt(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function bt(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function _t(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function yt(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function vt(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function wt(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Mt(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function kt(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function St(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Pt(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Dt(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ct(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Tt(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function At(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ft(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function It(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ot(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Rt(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Lt(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Et(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Nt(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function zt(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Bt(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Wt(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Vt(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ht(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function jt(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ut(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function qt(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Yt(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Gt(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Xt(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Kt(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Zt(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Qt(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Jt(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function $t(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function te(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ee(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ie(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ne(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function oe(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ae(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function se(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function le(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ce(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ue(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function de(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function he(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function fe(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ge(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function pe(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function me(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function xe(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function be(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function _e(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ye(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ve(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function we(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Me(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ke(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Se(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Pe(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function De(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ce(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Te(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ae(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Fe(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ie(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Oe(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Re(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Le(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ee(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ne(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ze(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Be(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function We(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ve(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function He(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function je(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ue(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function qe(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ye(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ge(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Xe(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ke(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ze(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Qe(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Je(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function $e(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ti(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ei(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ii(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ni(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function oi(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ai(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function si(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function li(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ci(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ui(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function di(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function hi(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function fi(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function gi(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function pi(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function mi(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function xi(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function bi(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function _i(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function yi(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function vi(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function wi(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Mi(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ki(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Si(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Pi(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Di(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ci(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ti(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ai(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Fi(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ii(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Oi(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ri(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Li(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ei(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ni(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function zi(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Bi(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Wi(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Vi(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Hi(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ji(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ui(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function qi(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Yi(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Gi(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Xi(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ki(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Zi(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Qi(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ji(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function $i(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function tn(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function en(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function nn(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function on(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function an(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function sn(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ln(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function cn(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function un(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function dn(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function hn(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function fn(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function gn(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function pn(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function mn(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function xn(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function bn(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function _n(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function yn(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function vn(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function wn(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Mn(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function kn(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Sn(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Pn(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Dn(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Cn(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Tn(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function An(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Fn(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function In(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function On(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Rn(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ln(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function En(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Nn(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function zn(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Bn(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Wn(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Vn(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Hn(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function jn(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Un(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function qn(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Yn(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Gn(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Xn(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Kn(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Zn(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Qn(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Jn(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function $n(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function to(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function eo(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function io(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function no(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function oo(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ao(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function so(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function lo(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function co(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function uo(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ho(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function fo(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function go(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function po(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function mo(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function xo(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function bo(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function _o(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function yo(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function vo(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function wo(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Mo(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ko(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function So(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Po(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Do(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Co(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function To(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ao(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Fo(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Io(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Oo(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ro(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Lo(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Eo(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function No(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function zo(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Bo(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Wo(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Vo(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ho(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function jo(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Uo(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function qo(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Yo(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Go(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Xo(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ko(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Zo(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Qo(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Jo(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function $o(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ta(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ea(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ia(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function na(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function oa(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function aa(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function sa(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function la(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ca(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ua(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function da(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ha(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function fa(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ga(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function pa(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ma(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function xa(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ba(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function _a(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ya(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function va(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function wa(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ma(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ka(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Sa(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Pa(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Da(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ca(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ta(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Aa(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Fa(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ia(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Oa(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ra(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function La(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ea(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Na(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function za(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ba(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Wa(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Va(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ha(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ja(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ua(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function qa(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ya(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ga(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Xa(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ka(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Za(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Qa(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ja(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function $a(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function tb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function eb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ib(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function nb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ob(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ab(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function sb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function lb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function cb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ub(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function db(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function hb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function fb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function gb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function pb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function mb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function xb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function bb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function _b(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function yb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function vb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function wb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Mb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function kb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Sb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Pb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Db(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Cb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Tb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ab(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Fb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ib(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ob(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Rb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Lb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Eb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Nb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function zb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Bb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Wb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Vb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Hb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function jb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ub(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function qb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Yb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Gb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Xb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Kb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Zb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Qb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Jb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function $b(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function t_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function e_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function i_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function n_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function o_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function a_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function s_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function l_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function c_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function u_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function d_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function h_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function f_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function g_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function p_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function m_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function x_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function b_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function __(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function y_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function v_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function w_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function M_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function k_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function S_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function P_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function D_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function C_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function T_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function A_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function F_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function I_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function O_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function R_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function L_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function E_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function N_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function z_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function B_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function W_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function V_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function H_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function j_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function U_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function q_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Y_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function G_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function X_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function K_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Z_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Q_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function J_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function $_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function t0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function e0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function i0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function n0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function o0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function a0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function s0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function l0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function c0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function u0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function d0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function h0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function f0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function g0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function p0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function m0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function x0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function b0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function _0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function y0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function v0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function w0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function M0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function k0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function S0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function P0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function D0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function C0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function T0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function A0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function F0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function I0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function O0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function R0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function L0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function E0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function N0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function z0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function B0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function W0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function V0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function H0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function j0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function U0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function q0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Y0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function G0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function X0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function K0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Z0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Q0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function J0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function $0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function t1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function e1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function i1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function n1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function o1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function a1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function s1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function l1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function c1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function u1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function d1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function h1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function f1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function g1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function p1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function m1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function x1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function b1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function _1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function y1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function v1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function w1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function M1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function k1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function S1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function P1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function D1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function C1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function T1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function A1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function F1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function I1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function O1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function R1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function L1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function E1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function N1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function z1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function B1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function W1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function V1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function H1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function j1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function U1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function q1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Y1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function G1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function X1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function K1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Z1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Q1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function J1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function $1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function t2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function e2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function i2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function n2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function o2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function a2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function s2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function l2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function c2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function u2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function d2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function h2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function f2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function g2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function p2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function m2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function x2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function b2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function _2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function y2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function v2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function w2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function M2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function k2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function S2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function P2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function D2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function C2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function T2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function A2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function F2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function I2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function O2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function R2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function L2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function E2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function N2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function z2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function B2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function W2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function V2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function H2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function j2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function U2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function q2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Y2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function G2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function X2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function K2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Z2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Q2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function J2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function $2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function t3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function e3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function i3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function n3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function o3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function a3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function s3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function l3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function c3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function u3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function d3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function h3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function f3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function g3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function p3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function m3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function x3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function b3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function _3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function y3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function v3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function w3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function M3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function k3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function S3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function P3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function D3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function C3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function T3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function A3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function F3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function I3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function O3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function R3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function L3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function E3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function N3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function z3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function B3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function W3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function V3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function H3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function j3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function U3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function q3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Y3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function G3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function X3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function K3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Z3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Q3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function J3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function $3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function t4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function e4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function i4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function n4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function o4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function a4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function s4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function l4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function c4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function u4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function d4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function h4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function f4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function g4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function p4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function m4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function x4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function b4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function _4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function y4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function v4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function w4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function M4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function k4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function S4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function P4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function D4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function C4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function T4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function A4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function F4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function I4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function O4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function R4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function L4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function E4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function N4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function z4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function B4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function W4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function V4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function H4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function j4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function U4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function q4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Y4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function G4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function X4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function K4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Z4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Q4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function J4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function $4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function t5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function e5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function i5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function n5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function o5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function a5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function s5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function l5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function c5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function u5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function d5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function h5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function f5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function g5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function p5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function m5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function x5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function b5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function _5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function y5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function v5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function w5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function M5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function k5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function S5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function P5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function D5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function C5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function T5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function A5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function F5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function I5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function O5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function R5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function L5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function E5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function N5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function z5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function B5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function W5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function V5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function H5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function j5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function U5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function q5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Y5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function G5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function X5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function K5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Z5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Q5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function J5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function $5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function t6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function e6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function i6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function n6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function o6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function a6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function s6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function l6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function c6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function u6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function d6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function h6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function f6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function g6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function p6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function m6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function x6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function b6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function _6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function y6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function v6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function w6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function M6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function k6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function S6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function P6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function D6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function C6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function T6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function A6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function F6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function I6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function O6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function R6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function L6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function E6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function N6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function z6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function B6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function W6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function V6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function H6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function j6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function U6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function q6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Y6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function G6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function X6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function K6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Z6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Q6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function J6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function $6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function t7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function e7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function i7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function n7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function o7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function a7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function s7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function l7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function c7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function u7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function d7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function h7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function f7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function g7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function p7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function m7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function x7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function b7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function _7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function y7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function v7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function w7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function M7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function k7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function S7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function P7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function D7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function C7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function T7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function A7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function F7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function I7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function O7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function R7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function L7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function E7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function N7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function z7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function B7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function W7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function V7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function H7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function j7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function U7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function q7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Y7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function G7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function X7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function K7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Z7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Q7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function J7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function $7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function t8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function e8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function i8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function n8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function o8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function a8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function s8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function l8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function c8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function u8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function d8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function h8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function f8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function g8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function p8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function m8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function x8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function b8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function _8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function y8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function v8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function w8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function M8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function k8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function S8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function P8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function D8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function C8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function T8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function A8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function F8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function I8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function O8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function R8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function L8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function E8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function N8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function z8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function B8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function W8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function V8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function H8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function j8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function U8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function q8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Y8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function G8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function X8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function K8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Z8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Q8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function J8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function $8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function t9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function e9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function i9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function n9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function o9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function a9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function s9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function l9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function c9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function u9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function d9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function h9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function f9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function g9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function p9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function m9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function x9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function b9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function _9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function y9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function v9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function w9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function M9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function k9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function S9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function P9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function D9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function C9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function T9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function A9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function F9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function I9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function O9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function R9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function L9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function E9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function N9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function z9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function B9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function W9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function V9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function H9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function j9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function U9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function q9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Y9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function G9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function X9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function K9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Z9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Q9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function J9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function $9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ta(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ea(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ia(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function na(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function oa(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function aa(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function sa(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function la(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ca(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ua(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function da(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ha(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function fa(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ga(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function pa(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ma(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function xa(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ba(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function _a(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ya(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function va(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function wa(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ma(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ka(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Sa(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Pa(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Da(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ca(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ta(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Aa(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Fa(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ia(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Oa(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ra(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function La(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ea(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Na(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function za(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ba(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Wa(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Va(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ha(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ja(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ua(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function qa(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ya(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ga(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Xa(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ka(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Za(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Qa(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ja(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function $a(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function tb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function eb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ib(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function nb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ob(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ab(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function sb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function lb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function cb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function ub(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function db(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function hb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function fb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function gb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function pb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function mb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function xb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function bb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function _b(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function yb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function vb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function wb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Mb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function kb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Sb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Pb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Db(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Cb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Tb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ab(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Fb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ib(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ob(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Rb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Lb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Eb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Nb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function zb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Bb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Wb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Vb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Hb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function jb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Ub(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function qb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Yb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Gb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Xb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Kb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Zb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Qb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Jb(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function $b(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function t_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function e_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function i_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function n_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function o_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function a_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function s_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function l_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function c_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function u_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function d_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function h_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function f_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function g_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function p_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function m_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function x_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function b_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function __(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function y_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function v_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function w_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function M_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function k_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function S_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function P_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function D_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function C_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function T_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function A_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function F_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function I_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function O_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function R_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function L_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function E_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function N_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function z_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function B_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function W_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function V_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function H_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function j_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function U_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function q_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Y_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function G_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function X_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function K_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Z_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Q_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function J_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function $_(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function t0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function e0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function i0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function n0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function o0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function a0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function s0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function l0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function c0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function u0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function d0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function h0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function f0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function g0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function p0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function m0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function x0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function b0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function _0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function y0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function v0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function w0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function M0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function k0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function S0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function P0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function D0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function C0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function T0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function A0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function F0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function I0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function O0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function R0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function L0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function E0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function N0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function z0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function B0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function W0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function V0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function H0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function j0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function U0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function q0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Y0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function G0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function X0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function K0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Z0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Q0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function J0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function $0(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function t1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function e1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function i1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function n1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function o1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function a1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function s1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function l1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function c1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function u1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function d1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function h1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function f1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function g1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function p1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function m1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function x1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function b1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function _1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function y1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function v1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function w1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function M1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function k1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function S1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function P1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function D1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function C1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function T1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function A1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function F1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function I1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function O1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function R1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function L1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function E1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function N1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function z1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function B1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function W1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function V1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function H1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function j1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function U1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function q1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Y1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function G1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function X1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function K1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Z1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Q1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function J1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function $1(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function t2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function e2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function i2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function n2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function o2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function a2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function s2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function l2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function c2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function u2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function d2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function h2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function f2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function g2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function p2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function m2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function x2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function b2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function _2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function y2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function v2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function w2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function M2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function k2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function S2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function P2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function D2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function C2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function T2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function A2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function F2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function I2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function O2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function R2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function L2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function E2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function N2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function z2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function B2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function W2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function V2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function H2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function j2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function U2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function q2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Y2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function G2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function X2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function K2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Z2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Q2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function J2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function $2(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function t3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function e3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function i3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function n3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function o3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function a3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function s3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function l3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function c3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function u3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function d3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function h3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function f3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function g3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function p3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function m3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function x3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function b3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function _3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function y3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function v3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function w3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function M3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function k3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function S3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function P3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function D3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function C3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function T3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function A3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function F3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function I3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function O3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function R3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function L3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function E3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function N3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function z3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function B3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function W3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function V3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function H3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function j3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function U3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function q3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Y3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function G3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function X3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function K3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Z3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Q3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function J3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function $3(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function t4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function e4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function i4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function n4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function o4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function a4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function s4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function l4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function c4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function u4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function d4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function h4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function f4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function g4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function p4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function m4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function x4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function b4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function _4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function y4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function v4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function w4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function M4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function k4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function S4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function P4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function D4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function C4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function T4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function A4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function F4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function I4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function O4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function R4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function L4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function E4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function N4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function z4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function B4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function W4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function V4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function H4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function j4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function U4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function q4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Y4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function G4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function X4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function K4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Z4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Q4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function J4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function $4(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function t5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function e5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function i5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function n5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function o5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function a5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function s5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function l5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function c5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function u5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function d5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function h5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function f5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function g5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function p5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function m5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function x5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function b5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function _5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function y5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function v5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function w5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function M5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function k5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function S5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function P5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function D5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function C5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function T5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function A5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function F5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function I5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function O5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function R5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function L5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function E5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function N5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function z5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function B5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function W5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function V5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function H5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function j5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function U5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function q5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Y5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function G5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function X5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function K5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Z5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Q5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function J5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function $5(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function t6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function e6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function i6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function n6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function o6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function a6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function s6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function l6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function c6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function u6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function d6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function h6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function f6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function g6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function p6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function m6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function x6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function b6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function _6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function y6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function v6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function w6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function M6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function k6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function S6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function P6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function D6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function C6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function T6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function A6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function F6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function I6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function O6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function R6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function L6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function E6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function N6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function z6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function B6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function W6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function V6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function H6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function j6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function U6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function q6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Y6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function G6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function X6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function K6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Z6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Q6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function J6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function $6(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function t7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function e7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function i7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function n7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function o7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function a7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function s7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function l7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function c7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function u7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function d7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function h7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function f7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function g7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function p7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function m7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function x7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function b7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function _7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function y7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function v7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function w7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function M7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function k7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function S7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function P7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function D7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function C7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function T7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function A7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function F7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function I7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function O7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function R7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function L7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function E7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function N7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function z7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function B7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function W7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function V7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function H7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function j7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function U7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function q7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Y7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function G7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function X7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function K7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Z7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Q7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function J7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function $7(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function t8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function e8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function i8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function n8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function o8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function a8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function s8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function l8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function c8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function u8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function d8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function h8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function f8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function g8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function p8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function m8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function x8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function b8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function _8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function y8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function v8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function w8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function M8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function k8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function S8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function P8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function D8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function C8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function T8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function A8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function F8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function I8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function O8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function R8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function L8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function E8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function N8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function z8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function B8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function W8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function V8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function H8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function j8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function U8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function q8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Y8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function G8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function X8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function K8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Z8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Q8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function J8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function $8(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function t9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function e9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function i9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function n9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function o9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function a9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function s9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function l9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function c9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function u9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function d9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function h9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function f9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function g9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function p9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function m9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function x9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function b9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function _9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function y9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function v9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function w9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function M9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function k9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function S9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function P9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function D9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function C9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function T9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function A9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function F9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function I9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function O9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function R9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function L9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function E9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function N9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function z9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function B9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function W9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function V9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function H9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function j9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function U9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function q9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Y9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function G9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function X9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function K9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Z9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function Q9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function J9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }
  function $9(t) {
    return t.map((t) => Math.round(1e5 * t) / 1e5);
  }

  // Chart.js core implementation would go here
  // This is a placeholder for the actual Chart.js library
  // In a real implementation, you would include the full Chart.js library
  // or use a CDN version
  
  // For demonstration purposes, we'll create a simple chart object
  var Chart = function(ctx, config) {
    this.ctx = ctx;
    this.config = config;
    this.data = config.data;
    this.options = config.options || {};
    
    // Simple bar chart rendering
    this.render = function() {
      var canvas = ctx.canvas;
      var width = canvas.width;
      var height = canvas.height;
      var padding = 40;
      
      // Clear canvas
      ctx.clearRect(0, 0, width, height);
      
      // Draw title
      if (this.config.options && this.config.options.plugins && 
          this.config.options.plugins.title && 
          this.config.options.plugins.title.text) {
        ctx.font = "16px Arial";
        ctx.fillStyle = "#333";
        ctx.textAlign = "center";
        ctx.fillText(this.config.options.plugins.title.text, width/2, 20);
      }
      
      // Draw axes
      ctx.beginPath();
      ctx.moveTo(padding, padding);
      ctx.lineTo(padding, height - padding);
      ctx.lineTo(width - padding, height - padding);
      ctx.strokeStyle = "#999";
      ctx.stroke();
      
      // Draw bars
      if (this.data && this.data.datasets) {
        var dataset = this.data.datasets[0];
        var labels = this.data.labels;
        var values = dataset.data;
        var maxVal = Math.max(...values);
        var barWidth = (width - 2 * padding) / values.length * 0.8;
        var barSpacing = (width - 2 * padding) / values.length * 0.2;
        
        for (var i = 0; i < values.length; i++) {
          var barHeight = (values[i] / maxVal) * (height - 2 * padding);
          var x = padding + i * (barWidth + barSpacing);
          var y = height - padding - barHeight;
          
          // Draw bar
          ctx.fillStyle = dataset.backgroundColor || "#4e73df";
          ctx.fillRect(x, y, barWidth, barHeight);
          
          // Draw label
          ctx.fillStyle = "#333";
          ctx.font = "12px Arial";
          ctx.textAlign = "center";
          ctx.fillText(labels[i], x + barWidth/2, height - padding + 20);
        }
      }
    };
    
    // Initial render
    this.render();
  };
  
  // Export Chart
  return Chart;
});