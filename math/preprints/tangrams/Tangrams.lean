/-
The cost of avoiding tangrams to bounded additive error
Sinity, 27 December 2026. AI-assisted research. Apache-2.0.

One Lean 4.37.1 file, requiring only Mathlib at 58f6e1abecd1dd1ec62c854c5c1d0aa266502bcf.
The public statements are Tangram.problem_one, Tangram.finite_gap and Tangram.finite_lead.
For the model see Tangram.Cut, Tangram.Avoids and Tangram.Admits.
The upper bounds in the paper have written proofs.
-/
import Mathlib.Analysis.SpecialFunctions.Log.Monotone
import Mathlib.Data.Fintype.Card
import Mathlib.Analysis.SpecificLimits.Normed
import Mathlib.Analysis.SpecialFunctions.Log.Base
import Mathlib.Tactic.Linarith
import Mathlib.Data.Fintype.BigOperators
import Mathlib.Data.List.Nodup
import Mathlib.Data.Fintype.Pi
import Mathlib.Data.Fintype.Pigeonhole
import Mathlib.Data.List.Perm.Basic
import Mathlib.Data.List.OfFn

/-! ## Pairing equal blocks -/

namespace Tangram
open List
variable {α : Type*}

theorem pairs (l : List α) :
    ∃ p r : List α, l.Perm (p ++ p ++ r) ∧ r.Nodup := by
  classical
  induction l with
  | nil => exact ⟨[], [], .nil, .nil⟩
  | cons a l ih =>
    obtain ⟨p,r,h,hr⟩ := ih
    by_cases ha : a ∈ r
    · obtain ⟨s,t,e⟩ := List.append_of_mem ha
      subst r
      refine ⟨a :: p, s ++ t, ?_, ?_⟩
      · have u := (List.perm_middle (a := a) (l₁ := s) (l₂ := t))
        have v := (List.perm_middle (a := a) (l₁ := p) (l₂ := s ++ t))
        apply Perm.trans (h.cons a)
        simp only [cons_append, append_assoc]
        apply Perm.cons
        exact ((u.append_left p).trans v).append_left p
      · exact hr.sublist ((List.sublist_cons_self a t).append_left s)
    · refine ⟨p, a :: r, (h.cons a).trans ?_, nodup_cons.mpr ⟨ha,hr⟩⟩
      exact perm_middle.symm

theorem compression [Fintype α] (l : List α) (b : ℕ) :
    ∃ p r : List α, l.Perm (p ++ p ++ r) ∧
      2 * p.length + b * r.length ≤ l.length + b * Fintype.card α := by
  obtain ⟨p,r,h,hr⟩ := pairs l
  refine ⟨p,r,h,?_⟩
  have hc := Nat.mul_le_mul_left b (List.Nodup.length_le_card hr)
  rw [h.length_eq, length_append, length_append]
  omega

end Tangram

/-! ## A numerical consequence of the finite inequality -/

open Filter
open scoped Topology

namespace TangLimit

/-- The only input from word combinatorics. Division rounds down. -/
def Compression (q : ℕ → ℕ) : Prop :=
  ∀ k b : ℕ, 0 < k → 0 < b → k + 2 ≤ 2 ^ q k / b + b * q k ^ b + b

private theorem overhead (b : ℕ) :
    ∀ᶠ n : ℕ in atTop, (b * n ^ b + b) * b < 2 ^ n := by
  have two : (1 : ℝ) < 2 := by norm_num
  have h := (((tendsto_pow_const_div_const_pow_of_one_lt b two).const_mul (b : ℝ)).add
    ((tendsto_pow_const_div_const_pow_of_one_lt 0 two).const_mul (b : ℝ))).mul_const (b : ℝ)
  simp only [mul_zero, add_zero, zero_mul] at h
  filter_upwards [h.eventually (gt_mem_nhds zero_lt_one)] with n hn
  change ((b : ℝ) * (n ^ b / (2 : ℝ) ^ n) + b * ((n : ℝ) ^ 0 / 2 ^ n)) * b < 1 at hn
  rw [pow_zero, ← mul_div_assoc, ← mul_div_assoc, mul_one, ← add_div,
      div_mul_eq_mul_div, div_lt_iff₀ (by positivity), one_mul] at hn
  exact_mod_cast hn

/-- A fixed block length suffices for each requested multiplier. -/
theorem eventually_gt (q : ℕ → ℕ) (h : Compression q) (C : ℕ) :
    ∀ᶠ k in atTop, k * C < 2 ^ q k := by
  let b := 2 * C + 1
  obtain ⟨N, hN⟩ := eventually_atTop.1 (overhead b)
  filter_upwards [eventually_gt_atTop (2 ^ N + b * N ^ b + b)] with k hk
  have hk0 : 0 < k := lt_of_le_of_lt (Nat.zero_le _) hk
  have bound := h k b hk0 (by unfold b; omega)
  have hn : N ≤ q k := by
    by_contra! hsmall
    have h₁ : 2 ^ q k / b ≤ 2 ^ N :=
      (Nat.div_le_self _ _).trans (Nat.pow_le_pow_right (by decide) hsmall.le)
    have h₂ := Nat.mul_le_mul_left b (Nat.pow_le_pow_left hsmall.le b)
    omega
  have hm := Nat.mul_le_mul_right b bound
  rw [add_assoc, Nat.add_mul (2 ^ q k / b)] at hm
  have hd := Nat.div_mul_le_self (2 ^ q k) b
  have ho := hN (q k) hn
  have key : k * b < 2 ^ q k + 2 ^ q k :=
    lt_of_le_of_lt (Nat.mul_le_mul_right b (Nat.le_add_right k 2))
      (lt_of_le_of_lt hm (Nat.add_lt_add_of_le_of_lt hd ho))
  unfold b at key
  nlinarith

theorem eventually_log_gap (q : ℕ → ℕ) (h : Compression q) (C : ℝ) :
    ∀ᶠ k : ℕ in atTop, Real.logb 2 k + C < (q k : ℝ) := by
  obtain ⟨m, hm⟩ := exists_nat_gt C
  filter_upwards [eventually_gt q h (2 ^ m), eventually_gt_atTop 0] with k hk hk0
  have two : (1 : ℝ) < 2 := by norm_num
  have hx : (k : ℝ) * 2 ^ m < 2 ^ q k := by exact_mod_cast hk
  have hl := Real.logb_lt_logb two (by positivity) hx
  rw [Real.logb_mul (by positivity) (by positivity), Real.logb_pow, Real.logb_pow,
    Real.logb_self_eq_one two, mul_one, mul_one] at hl
  exact lt_trans (add_lt_add_right hm _) hl

theorem no_constant (q : ℕ → ℕ) (h : Compression q) :
    ¬ ∃ C : ℝ, ∀ k : ℕ, 0 < k → (q k : ℝ) ≤ Real.logb 2 k + C := by
  rintro ⟨C, hC⟩
  obtain ⟨k, hk, hk0⟩ := ((eventually_log_gap q h C).and (eventually_gt_atTop 0)).exists
  exact (hC k hk0).not_gt hk

/-- Nonvacuity, including the smallest admissible block length. -/
example : Compression (fun k => k + 2) := by
  intro k b _ hb
  have hp : k + 2 ≤ (k + 2) ^ b := by
    simpa using Nat.pow_le_pow_right (show 0 < k + 2 by omega) (show 1 ≤ b from hb)
  have he := hp.trans (Nat.le_mul_of_pos_left _ hb)
  exact (he.trans (Nat.le_add_left _ _)).trans (Nat.le_add_right _ _)

end TangLimit

/-! ## Words, contiguous factors and cuts -/

namespace Tangram
open List
variable {q b : ℕ}
abbrev Word (q : ℕ) := List (Fin q)

def EvenWord (w : Word q) := ∀ a, w.count a % 2 = 0

/-- Each side uses at least one piece. The two sides need only agree after concatenation. -/
def Cut (w : Word q) (k : ℕ) : Prop :=
  ∃ ps u v : List (Word q), ps.flatten = w ∧ [] ∉ ps ∧
    ps.length ≤ k + 1 ∧ ps.Perm (u ++ v) ∧ u.flatten = v.flatten ∧ u.flatten ≠ []

private theorem blocks (w : Word q) (hb : 0 < b) :
    ∃ (l : List (Fin b → Fin q)) (t : Word q),
      (l.map ofFn).flatten ++ t = w ∧ l.length = w.length / b ∧ t.length = w.length % b := by
  by_cases h : w.length < b
  · exact ⟨[], w, rfl, (Nat.div_eq_of_lt h).symm, (Nat.mod_eq_of_lt h).symm⟩
  have he : (w.take b).length = b := by simp [Nat.min_eq_left (Nat.le_of_not_gt h)]
  have hex : ∃ f : Fin b → Fin q, ofFn f = w.take b := by
    generalize w.take b = z at *
    subst b
    exact ⟨z.get, ofFn_get z⟩
  obtain ⟨f,hf⟩ := hex
  obtain ⟨l,t,hw,hl,ht⟩ := blocks (w.drop b) hb
  refine ⟨f :: l,t,?_,?_,?_⟩
  · simp only [map_cons, flatten_cons, append_assoc, hw, hf, take_append_drop]
  · rw [length_cons, hl, length_drop, Nat.div_eq_sub_div hb (by omega : b ≤ w.length)]
  · rw [ht, length_drop, ← Nat.mod_eq_sub_mod (by omega : b ≤ w.length)]
termination_by w.length
decreasing_by simp only [length_drop]; omega

private theorem pairLetters (w : Word q) (he : EvenWord w) :
    ∃ s, w.Perm (s ++ s) := by
  obtain ⟨s,r,h,hr⟩ := pairs w
  refine ⟨s, ?_⟩
  cases r with
  | nil => simpa using h
  | cons a t =>
    have ha := nodup_iff_count_eq_one.mp hr a (by simp : a ∈ a :: t)
    specialize he a
    rw [h.count_eq, count_append, count_append, ha] at he
    omega

private def singles {α : Type} (w : List α) := w.map (fun a => [a])

@[simp] private theorem joinSingles {α : Type} (w : List α) : (singles w).flatten = w := by
  induction w <;> simp_all [singles]

private theorem joinMany (l : List (Word q)) :
    (l.map singles).flatten = singles l.flatten := by
  induction l <;> simp_all [singles]

private theorem size (l : List (Fin b → Fin q)) :
    (l.map ofFn).flatten.length = b * l.length := by
  induction l <;> simp_all [Nat.mul_add, Nat.add_comm]

/-- Pull the groups of pieces back to the original block order. -/
private theorem restore (l : List (Word q)) (g : List (List (Word q)))
    (h : l.Perm (g.map flatten)) :
    ∃ ps : List (Word q), ps.flatten = l.flatten ∧ ps.Perm g.flatten := by
  have hh : Relation.Comp (· = List.map flatten ·) (· ~ ·) l g := by
    rw [eq_map_comp_perm]
    exact h
  obtain ⟨gs,rfl,hg⟩ := hh
  refine ⟨gs.flatten, ?_, hg.flatten⟩
  clear hg h
  induction gs <;> simp_all

private theorem shuffle (x y : List (Word q)) :
    (x ++ x ++ (y ++ y)).Perm (x ++ y ++ (x ++ y)) := by
  simp only [append_assoc]
  simpa only [append_assoc] using ((perm_append_comm (l₁ := x) (l₂ := y)).append_right y |>.append_left x)

theorem cutWitness (w : Word q) (hw : w ≠ []) (he : EvenWord w) (hb : 0 < b) :
    ∃ ps u : List (Word q), ps.flatten = w ∧ [] ∉ ps ∧
      ps.length ≤ w.length / b + b * q ^ b + w.length % b ∧
      ps.Perm (u ++ u) ∧ u.flatten ≠ [] := by
  obtain ⟨l,t,hl,hn,ht⟩ := blocks w hb
  obtain ⟨p,r,h,hc⟩ := compression l b
  rw [Fintype.card_pi_const, Fintype.card_fin, hn] at hc
  let x := p.map ofFn
  let y := r.map ofFn ++ [t]
  have hp : (l.map ofFn ++ [t]).Perm (x ++ x ++ y) := by
    simpa [x,y,append_assoc] using (h.map ofFn).append_right [t]
  have hw' : (l.map ofFn ++ [t]).flatten = w := by simp [hl]
  have hy : EvenWord y.flatten := by
    intro a
    specialize he a
    rw [← hw', hp.flatten.count_eq, flatten_append, flatten_append,
      count_append, count_append] at he
    omega
  obtain ⟨s,hs⟩ := pairLetters _ hy
  let g := singles (x ++ x) ++ y.map singles
  have hg : g.map flatten = x ++ x ++ y := by
    have e : ∀ z : Word q, (singles z).flatten = z := joinSingles
    simp only [g,map_append]
    congr 1
    · simp [singles, Function.comp_def]
    · simp [Function.comp_def, e]
  obtain ⟨ps,ha,hps⟩ := restore _ g (hg.symm ▸ hp : (l.map ofFn ++ [t]).Perm (g.map flatten))
  rw [hw'] at ha
  unfold g at hps
  rw [flatten_append, joinSingles, joinMany] at hps
  have hu : ps.Perm ((x ++ singles s) ++ (x ++ singles s)) := by
    apply hps.trans
    apply Perm.trans _ (shuffle x (singles s))
    apply Perm.append_left
    simpa [singles] using hs.map (fun a => [a])
  refine ⟨ps,x ++ singles s,ha,?_,?_,hu,?_⟩
  · rw [hu.mem_iff]
    have hx : [] ∉ x := by
      intro hm
      obtain ⟨f,_,hf⟩ := mem_map.mp hm
      have := congrArg length hf
      simp only [length_ofFn, length_nil] at this
      omega
    simp [hx,singles]
  · have ey : y.flatten.length = b * r.length + t.length := by
      rw [show y = r.map ofFn ++ [t] from rfl, flatten_append, length_append, size]
      simp
    rw [hps.length_eq, length_append, length_append, show x.length = p.length from length_map _,
      show (singles y.flatten).length = y.flatten.length from length_map _, ey, ht]
    omega
  · intro hem
    have hh := hu.flatten
    rw [ha, flatten_append, hem, append_nil] at hh
    exact hw (by simpa using hh)

def Avoids (w : Word q) (k : ℕ) :=
  ∀ a f z : Word q, w = a ++ f ++ z → ¬ Cut f k

def Admits (q k : ℕ) := ∀ n : ℕ, ∃ w : Word q, n ≤ w.length ∧ Avoids w k

theorem evenFactor (w : Word q) (hw : 2 ^ q ≤ w.length) :
    ∃ a f z : Word q, w = a ++ f ++ z ∧ f ≠ [] ∧ f.length ≤ 2 ^ q ∧ EvenWord f := by
  let parity : Fin (2 ^ q + 1) → Fin q → Fin 2 :=
    fun i a => ⟨(w.take i.val).count a % 2, Nat.mod_lt _ (by decide)⟩
  obtain ⟨i,j,hij,he⟩ := Fintype.exists_ne_map_eq_of_card_lt parity
    (by rw [Fintype.card_pi_const, Fintype.card_fin, Fintype.card_fin]; omega)
  suffices ∀ i j : Fin (2 ^ q + 1), i.val < j.val → parity i = parity j →
      ∃ a f z : Word q, w = a ++ f ++ z ∧ f ≠ [] ∧ f.length ≤ 2 ^ q ∧ EvenWord f by
    rcases lt_or_gt_of_ne hij with h|h
    · exact this i j h he
    · exact this j i h he.symm
  intro u v huv e
  let f := (w.drop u.val).take (v.val - u.val)
  have ht : w.take v.val = w.take u.val ++ f := by
    unfold f
    rw [← take_add, Nat.add_sub_of_le huv.le]
  have hf : f.length = v.val - u.val := by
    simp only [f,length_take,length_drop]; omega
  refine ⟨w.take u.val,f,w.drop v.val,?_,?_,by omega,?_⟩
  · rw [← ht, take_append_drop]
  · intro hn
    rw [hn,length_nil] at hf
    omega
  · intro a
    have hc := congrArg Fin.val (congrFun e a)
    change (w.take u.val).count a % 2 = (w.take v.val).count a % 2 at hc
    rw [ht, count_append] at hc
    omega

theorem finiteBound {k : ℕ} (w : Word q) (hw : 2 ^ q ≤ w.length)
    (hav : Avoids w k) (hb : 0 < b) :
    k + 2 ≤ 2 ^ q / b + b * q ^ b + b := by
  obtain ⟨a,f,z,ha,hf,hn,he⟩ := evenFactor w hw
  obtain ⟨ps,u,hps,hne,hsize,hperm,hu⟩ := cutWitness f hf he hb
  have hd : f.length / b ≤ 2 ^ q / b := Nat.div_le_div_right hn
  have hm := Nat.mod_lt f.length hb
  by_contra h
  exact hav a f z ha ⟨ps,u,u,hps,hne,by omega,hperm,rfl,hu⟩

theorem fromAvoidance (t : ℕ → ℕ) (h : ∀ k, 0 < k → Admits (t k) k) :
    ∀ k b : ℕ, 0 < k → 0 < b → k + 2 ≤ 2 ^ t k / b + b * t k ^ b + b := by
  intro k b hk hb
  obtain ⟨w,hw,ha⟩ := h k hk (2 ^ t k)
  exact finiteBound w hw ha hb

private theorem pieces_le {ps : List (Word q)} (hn : [] ∉ ps) : ps.length ≤ ps.flatten.length := by
  induction ps with
  | nil => simp
  | cons a t ih =>
    simp only [mem_cons, not_or] at hn
    specialize ih hn.2
    have ha : 0 < a.length := length_pos_iff.mpr (Ne.symm hn.1)
    rw [length_cons, flatten_cons, length_append]
    omega

-- A short tail alone, with no full blocks.
example : Cut ([0,0] : Word 1) 1 := by
  obtain ⟨ps,u,hp,hn,hl,hm,hu⟩ := cutWitness ([0,0] : Word 1) (by decide)
    (by intro a; have : a = 0 := Subsingleton.elim _ _; subst a; decide) (by decide : 0 < 3)
  exact ⟨ps,u,u,hp,hn,by simpa [hp] using pieces_le hn,hm,rfl,hu⟩

end Tangram

open Filter in
theorem Tangram.gap (t : ℕ → ℕ) (h : ∀ k, 0 < k → Tangram.Admits (t k) k) (C : ℝ) :
    ∀ᶠ k : ℕ in atTop, Real.logb 2 k + C < (t k : ℝ) :=
  TangLimit.eventually_log_gap t (Tangram.fromAvoidance t h) C

/-! ## The near-sharp lower bound -/

open Real Filter
namespace TangLimit

private theorem twoBase : (1 : ℝ) < 2 := by norm_num

/-- Uniform in the budget. The subtraction is truncated, so small m needs no block. -/
theorem floorBound {k n m : ℕ} (hn : 0 < n) (hm : m ≤ n) (hp : n ^ m ≤ 2 ^ n)
    (hc : ∀ b : ℕ, 0 < b → k + 2 ≤ 2 ^ n / b + b * n ^ b + b) :
    k * m ≤ 2 ^ n + 4 * k := by
  by_cases hs : k * n ≤ 2 ^ n
  · exact (Nat.mul_le_mul_left k hm).trans (hs.trans (Nat.le_add_right _ _))
  let b := m - 3
  by_cases hb : 0 < b
  · have he : b + 3 = m := by unfold b at *; omega
    have hbn : b + 1 ≤ n := by omega
    have hpow : b ≤ n ^ b := by
      have hh := Nat.pow_le_pow_right hn (show 1 ≤ b from hb)
      rw [pow_one] at hh
      omega
    have ho : (b * n ^ b + b) * b ≤ k := by
      apply Nat.le_of_mul_le_mul_right _ hn
      calc
        _ ≤ ((b + 1) * n ^ b) * b * n := by
          rw [Nat.add_mul b 1, one_mul]
          exact Nat.mul_le_mul_right _ (Nat.mul_le_mul_right _ (by omega))
        _ ≤ n * n ^ b * n * n :=
          Nat.mul_le_mul_right _ (Nat.mul_le_mul (Nat.mul_le_mul_right _ hbn) (by omega))
        _ = n ^ m := by rw [← he, pow_add]; ring
        _ ≤ _ := hp.trans (le_of_not_ge hs)
    have hh := Nat.mul_le_mul_right b (hc b hb)
    rw [add_assoc, Nat.add_mul (2 ^ n / b), Nat.add_mul] at hh
    have hd := Nat.div_mul_le_self (2 ^ n) b
    rw [← he, Nat.mul_add]
    omega
  · have hm3 : m ≤ 3 := by unfold b at *; omega
    have := Nat.mul_le_mul_left k hm3
    omega

theorem ratio {k n : ℕ} (hn : (2 : ℝ) ≤ n)
    (hc : ∀ b : ℕ, 0 < b → k + 2 ≤ 2 ^ n / b + b * n ^ b + b) :
    (k : ℝ) * (n / logb 2 n) ≤ 2 ^ n + 5 * k := by
  have hn0 : (0 : ℝ) < n := by linarith
  have hl := logb_le_logb_of_le twoBase (by norm_num : (0 : ℝ) < 2) hn
  rw [logb_self_eq_one twoBase] at hl
  have hl0 : 0 < logb 2 n := by linarith
  let m := ⌊(n : ℝ) / logb 2 n⌋₊
  have hm : (m : ℝ) ≤ n / logb 2 n := Nat.floor_le (by positivity)
  have hmn : m ≤ n := by
    exact_mod_cast hm.trans (div_le_self hn0.le hl)
  have hpow : (n : ℝ) ^ m ≤ 2 ^ n := by
    apply (logb_le_logb twoBase (by positivity) (by positivity)).mp
    rw [logb_pow, logb_pow, logb_self_eq_one twoBase, mul_one]
    exact (le_div_iff₀ hl0).mp hm
  have hb := floorBound (show 0 < n by exact_mod_cast hn0) hmn (by exact_mod_cast hpow) hc
  have hb' : (k : ℝ) * m ≤ 2 ^ n + 4 * k := by exact_mod_cast hb
  have hx : (n : ℝ) / logb 2 n < (m : ℝ) + 1 := Nat.lt_floor_add_one _
  linarith [mul_le_mul_of_nonneg_left hx.le (Nat.cast_nonneg (α := ℝ) k)]

theorem lead (q : ℕ → ℕ) (h : Compression q) {ε : ℝ} (hε : 0 < ε) :
    ∀ᶠ k : ℕ in atTop, let L := logb 2 k;
                      L + logb 2 L - logb 2 (logb 2 L) - ε < (q k : ℝ) := by
  have hd : 0 < (2 : ℝ) ^ ε - 1 := sub_pos.mpr (one_lt_rpow twoBase hε)
  obtain ⟨C, hC⟩ := exists_nat_gt (5 / ((2 : ℝ) ^ ε - 1))
  have hC' := (div_lt_iff₀ hd).mp hC
  have ht : Tendsto (fun k : ℕ => logb 2 k) atTop atTop :=
    (tendsto_logb_atTop twoBase).comp tendsto_natCast_atTop_atTop
  filter_upwards [ht.eventually (eventually_ge_atTop (max 2 (exp 1))),
    eventually_gt q h 1, eventually_gt q h C, eventually_gt_atTop 0] with k hL hk hkc hk0
  let L := logb 2 k
  obtain ⟨hl, he⟩ := max_le_iff.mp (show max 2 (exp 1) ≤ L from hL)
  have hl0 : 0 < L := by linarith
  have hlog := logb_pos twoBase (show 1 < L by linarith)
  rw [mul_one] at hk
  have hn : L ≤ (q k : ℝ) := by
    have ht' := logb_le_logb_of_le twoBase (by positivity : (0 : ℝ) < k)
      (show (k : ℝ) ≤ 2 ^ q k by exact_mod_cast hk.le)
    rw [logb_pow, logb_self_eq_one twoBase, mul_one] at ht'
    exact ht'
  have hn0 := hl0.trans_le hn
  have hmono : L / logb 2 L ≤ (q k : ℝ) / logb 2 (q k) := by
    have ha : log (q k) / (q k : ℝ) ≤ log L / L :=
      log_div_self_antitoneOn he (he.trans hn) hn
    rw [div_le_div_iff₀ hn0 hl0] at ha
    rw [div_le_div_iff₀ hlog (logb_pos twoBase (by linarith))]
    unfold logb
    rw [← mul_div_assoc, ← mul_div_assoc]
    exact div_le_div_of_nonneg_right (by linarith) (log_pos twoBase).le
  have hkC : (k : ℝ) * C < 2 ^ q k := by exact_mod_cast hkc
  have ha := mul_lt_mul_of_pos_left hC' (show (0 : ℝ) < k by positivity)
  have hb := mul_lt_mul_of_pos_right hkC hd
  have hf := (mul_le_mul_of_nonneg_left hmono (Nat.cast_nonneg (α := ℝ) k)).trans
    (ratio (hl.trans hn) (fun b => h k b hk0))
  have hu : (k : ℝ) * (L / logb 2 L) < 2 ^ q k * (2 : ℝ) ^ ε := by
    linarith
  have hr := logb_lt_logb twoBase (by positivity) hu
  rw [logb_mul (by positivity) (by positivity), logb_div hl0.ne' hlog.ne',
    logb_mul (by positivity) (by positivity), logb_pow, logb_self_eq_one twoBase,
    logb_rpow (by norm_num) (by norm_num)] at hr
  change L + logb 2 L - logb 2 (logb 2 L) - ε < (q k : ℝ)
  change L + _ < _ at hr
  linarith

end TangLimit

theorem Tangram.lead (t : ℕ → ℕ) (h : ∀ k, 0 < k → Tangram.Admits (t k) k)
    {ε : ℝ} (hε : 0 < ε) :
    ∀ᶠ k : ℕ in atTop, let L := logb 2 k;
                      L + logb 2 L - logb 2 (logb 2 L) - ε < (t k : ℝ) :=
  TangLimit.lead t (Tangram.fromAvoidance t h) hε

/-! ## A formulation that quantifies directly over finite words -/

namespace Tangram

/- A numerical lower bound on every admissible alphabet size. Its existence
does not require assuming that arbitrarily long avoiding words exist. -/
private def Satisfies (k q : ℕ) : Prop :=
  ∀ b : ℕ, 0 < b → k + 2 ≤ 2 ^ q / b + b * q ^ b + b

private theorem feasible (k : ℕ) : ∃ q, Satisfies k q := by
  refine ⟨k + 2, ?_⟩
  intro b hb
  have hp : k + 2 ≤ (k + 2) ^ b := by
    simpa using Nat.pow_le_pow_right (show 0 < k + 2 by omega) (show 1 ≤ b from hb)
  have he := hp.trans (Nat.le_mul_of_pos_left _ hb)
  exact (he.trans (Nat.le_add_left _ _)).trans (Nat.le_add_right _ _)

open scoped Classical in
private noncomputable def lower (k : ℕ) := Nat.find (feasible k)

private theorem valid_lower : TangLimit.Compression lower := by
  classical
  intro k b _ hb
  exact Nat.find_spec (feasible k) b hb

private theorem lower_le {k q : ℕ} (w : Word q) (hw : 2 ^ q ≤ w.length) (ha : Avoids w k) :
    (lower k : ℝ) ≤ (q : ℝ) := by
  classical
  have h : Satisfies k q := fun _ hb => finiteBound w hw ha hb
  have e : lower k ≤ q := Nat.find_min' (feasible k) h
  exact_mod_cast e

open Real Filter

/-- Uniform in the alphabet. A single avoiding word of length at least 2^q suffices. -/
theorem finite_gap (C : ℝ) :
    ∀ᶠ k : ℕ in atTop, ∀ (q : ℕ) (w : Word q), 2 ^ q ≤ w.length → Avoids w k →
      logb 2 k + C < (q : ℝ) := by
  filter_upwards [TangLimit.eventually_log_gap lower valid_lower C] with k hk
  intro q w hw ha
  exact hk.trans_le (lower_le w hw ha)

/-- For each fixed positive ε the eventual lower bound is within ε of the three-log expression. -/
theorem finite_lead {ε : ℝ} (hε : 0 < ε) :
    ∀ᶠ k : ℕ in atTop, ∀ (q : ℕ) (w : Word q), 2 ^ q ≤ w.length → Avoids w k →
      let L := logb 2 k
      L + logb 2 L - logb 2 (logb 2 L) - ε < (q : ℝ) := by
  filter_upwards [TangLimit.lead lower valid_lower hε] with k hk
  intro q w hw ha
  exact lt_of_lt_of_le hk (lower_le w hw ha)

/-- Problem 1 of Dębski, Grytczuk, Pawlik, Przybyło and Śleszyńska-Nowak.
No fixed additive constant works, even if the alphabet is chosen afresh at each k. -/
theorem problem_one :
    ¬ ∃ C : ℝ, ∀ k : ℕ, 0 < k → ∃ q : ℕ, Admits q k ∧ (q : ℝ) ≤ logb 2 k + C := by
  rintro ⟨C, hC⟩
  obtain ⟨k, hk, hk0⟩ := ((finite_gap C).and (eventually_gt_atTop 0)).exists
  obtain ⟨q, hq, hsmall⟩ := hC k hk0
  obtain ⟨w, hw, ha⟩ := hq (2 ^ q)
  exact hsmall.not_gt (hk q w hw ha)

end Tangram

#print Tangram.Cut
#print Tangram.Avoids
#print Tangram.Admits
#check Tangram.problem_one
#check Tangram.finite_gap
#check Tangram.finite_lead
#print axioms Tangram.finiteBound
#print axioms Tangram.finite_gap
#print axioms Tangram.finite_lead
#print axioms Tangram.problem_one
