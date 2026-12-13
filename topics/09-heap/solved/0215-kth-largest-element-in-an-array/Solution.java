import java.util.*;

public class Solution {
    public int findKthLargest(int[] nums, int k) {
        PriorityQueue<Integer> heap = new PriorityQueue<>();   // min-heap
        for (int x : nums) {
            heap.offer(x);
            if (heap.size() > k) heap.poll();                  // drop the smallest: keep the k largest
        }
        return heap.peek();
    }

    // Quickselect: average O(n). Target index in ascending order is n - k.
    public int quickselect(int[] nums, int k) {
        int target = nums.length - k, lo = 0, hi = nums.length - 1;
        Random rnd = new Random(42);
        while (true) {
            int p = partition(nums, lo, hi, lo + rnd.nextInt(hi - lo + 1));
            if (p == target) return nums[p];
            if (p < target) lo = p + 1;
            else hi = p - 1;
        }
    }

    private int partition(int[] a, int lo, int hi, int pivotIdx) {   // Lomuto
        int pivot = a[pivotIdx];
        swap(a, pivotIdx, hi);
        int store = lo;
        for (int i = lo; i < hi; i++) if (a[i] < pivot) swap(a, i, store++);
        swap(a, store, hi);
        return store;
    }

    private void swap(int[] a, int i, int j) { int t = a[i]; a[i] = a[j]; a[j] = t; }

    static void check(int got, int want) { if (got != want) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        Solution s = new Solution();
        check(s.findKthLargest(new int[]{3, 2, 1, 5, 6, 4}, 2), 5);
        check(s.findKthLargest(new int[]{3, 2, 3, 1, 2, 4, 5, 5, 6}, 4), 4);
        check(s.findKthLargest(new int[]{1}, 1), 1);
        check(s.quickselect(new int[]{3, 2, 1, 5, 6, 4}, 2), 5);
        check(s.quickselect(new int[]{3, 2, 3, 1, 2, 4, 5, 5, 6}, 4), 4);
        check(s.quickselect(new int[]{2, 1}, 2), 1);
        System.out.println("All tests passed");
    }
}
