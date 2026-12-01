import Lean

/-! Five residue classes for which neither square/triangular orientation in OEIS
A401860 can occur. The final theorem states that such indices are unbounded.
Only the standard Lean distribution is required. -/
namespace A401860

def IsSquare (m : Nat) : Prop := ∃ s : Nat, m = s * s
def IsTriangular (m : Nat) : Prop := ∃ t : Nat, m = t * (t + 1) / 2

def HasWitness (n : Nat) : Prop :=
  ∃ k : Nat, 0 < k ∧
    ((IsSquare (n+k) ∧ IsTriangular (n*k)) ∨
     (IsTriangular (n+k) ∧ IsSquare (n*k)))

def excluded (r : Nat) : Bool := [13, 20, 34, 41, 48].contains r

private def squareTable (r : Nat) : Bool :=
  [0,1,2,4,8,9,11,15,16,18,22,23,25,29,30,32,36,37,39,43,44,46].contains r

private def doubleTriTable (r : Nat) : Bool :=
  [0,2,6,7,9,12,13,14,16,20,21,23,27,28,30,34,35,37,41,42,44,48].contains r

private def triangularTest (r : Nat) : Bool := doubleTriTable ((2*r)%49)

private theorem squaresCovered : ∀ s : Fin 49, squareTable ((s.val*s.val)%49) = true := by decide

private theorem triangularsCovered : ∀ t : Fin 49,
    doubleTriTable ((t.val*((t.val+1)%49))%49) = true := by decide

private theorem square_test {m : Nat} (h : IsSquare m) : squareTable (m%49) = true := by
  obtain ⟨s, rfl⟩ := h
  rw [Nat.mul_mod]
  exact squaresCovered ⟨s%49, Nat.mod_lt _ (by decide)⟩

private theorem triangular_test {m : Nat} (h : IsTriangular m) : triangularTest (m%49) = true := by
  obtain ⟨t, htri⟩ := h
  have parity : t*(t+1)%2 = 0 := by
    rw [Nat.mul_mod, Nat.add_mod t 1 2]
    have cases : t%2 = 0 ∨ t%2 = 1 := by omega
    rcases cases with he | ho
    · rw [he]
    · rw [ho]
  have ht : 2*m = t*(t+1) := by omega
  unfold triangularTest
  change doubleTriTable ((2%49 * (m%49))%49) = true
  rw [← Nat.mul_mod, ht, Nat.mul_mod, Nat.add_mod t 1 49]
  exact triangularsCovered ⟨t%49, Nat.mod_lt _ (by decide)⟩

private def passes (s p : Nat) : Bool :=
  (squareTable s && triangularTest p) || (triangularTest s && squareTable p)

set_option maxRecDepth 10000 in
set_option maxHeartbeats 8000000 in
private theorem certificate : ∀ a b : Fin 49, excluded a.val = true →
    passes ((a.val+b.val)%49) ((a.val*b.val)%49) = false := by decide

theorem excluded_no_witness {n : Nat} (h : excluded (n%49) = true) : ¬ HasWitness n := by
  rintro ⟨k, _, hpair⟩
  have fail := certificate ⟨n%49, Nat.mod_lt _ (by decide)⟩ ⟨k%49, Nat.mod_lt _ (by decide)⟩ h
  change passes ((n%49+k%49)%49) ((n%49*(k%49))%49) = false at fail
  rw [← Nat.add_mod, ← Nat.mul_mod] at fail
  rcases hpair with ⟨hs, ht⟩ | ⟨ht, hs⟩
  · simp [passes, square_test hs, triangular_test ht] at fail
  · simp [passes, square_test hs, triangular_test ht] at fail

theorem progression (j : Nat) : ¬ HasWitness (49*j+13) := by
  apply excluded_no_witness
  have hmod : (49*j+13)%49 = 13 := by omega
  rw [hmod]
  decide

theorem infinitely_many : ∀ bound : Nat, ∃ n : Nat, bound < n ∧ ¬ HasWitness n := by
  intro bound
  exact ⟨49*bound+13, by omega, progression bound⟩

#print axioms A401860.infinitely_many
#print axioms A401860.excluded_no_witness
end A401860
