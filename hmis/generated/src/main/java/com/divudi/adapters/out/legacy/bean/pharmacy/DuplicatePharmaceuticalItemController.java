package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.context.annotation.Scope;
import org.springframework.context.annotation.ScopedProxyMode;

import com.divudi.core.data.dto.DuplicateItemDto;
import com.divudi.adapters.out.legacy.core.data.dto.DuplicateItemGroup;
import com.divudi.adapters.out.legacy.core.facade.ItemFacade;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@Scope(value = "conversation", proxyMode = ScopedProxyMode.TARGET_CLASS)
public class DuplicatePharmaceuticalItemController implements Serializable {

    private static final long serialVersionUID = 1L;

    @Autowired
    @Lazy
    private ItemFacade itemFacade;

    private boolean detectByCode = true;

    private boolean detectByBarcode = true;

    private boolean detectByName = true;

    private boolean detectByFuzzyName = false;

    private int fuzzyMaxDistance = 2;

    private List<DuplicateItemGroup> duplicateGroups;

    private boolean searched;

    public String navigateToPossibleDuplicateItems() {
        duplicateGroups = null;
        searched = false;
        return "/pharmacy/pharmacy_report_possible_duplicate_items?faces-redirect=true";
    }

    public void detectDuplicates() {
        searched = true;
        duplicateGroups = new ArrayList<>();

        List<DuplicateItemDto> items = fetchCandidateItems();
        if (items.isEmpty()) {
            return;
        }

        if (detectByCode) {
            duplicateGroups.addAll(groupByKey(items, DuplicateItemGroup.MatchType.CODE));
        }
        if (detectByBarcode) {
            duplicateGroups.addAll(groupByKey(items, DuplicateItemGroup.MatchType.BARCODE));
        }
        if (detectByName) {
            duplicateGroups.addAll(groupByKey(items, DuplicateItemGroup.MatchType.NAME));
        }
        if (detectByFuzzyName) {
            duplicateGroups.addAll(groupByFuzzyName(items));
        }
    }

    @SuppressWarnings(value = "unchecked")
    private List<DuplicateItemDto> fetchCandidateItems() {
        String dto = "com.divudi.core.data.dto.DuplicateItemDto";
        String jpql = (((("SELECT new " + dto) + "(") + "i.id, i.name, COALESCE(i.code,''), COALESCE(i.barcode,''), 'AMP') ") + "FROM Amp i ") + "WHERE i.retired = false";
        return (List<DuplicateItemDto>) (itemFacade.findLightsByJpql(jpql));
    }

    private List<DuplicateItemGroup> groupByKey(List<DuplicateItemDto> items, DuplicateItemGroup.MatchType matchType) {
        Map<String, List<DuplicateItemDto>> buckets = new LinkedHashMap<>();
        for (DuplicateItemDto it : items) {
            String key = keyFor(it, matchType);
            if (key == null || key.isEmpty()) {
                continue;
            }
            buckets.computeIfAbsent(key, k -> new ArrayList<>()).add(it);
        }

        List<DuplicateItemGroup> groups = new ArrayList<>();
        for (Map.Entry<String, List<DuplicateItemDto>> e : buckets.entrySet()) {
            if (e.getValue().size() > 1) {
                groups.add(new DuplicateItemGroup(matchType, e.getKey(), e.getValue()));
            }
        }
        return groups;
    }

    private String keyFor(DuplicateItemDto it, DuplicateItemGroup.MatchType matchType) {
        switch (matchType) {
            case CODE:
                return it.getCode() == null ? null : it.getCode().trim().toUpperCase();
            case BARCODE:
                return it.getBarcode() == null ? null : it.getBarcode().trim().toUpperCase();
            case NAME:
                return normalizeName(it.getName());
            default:
                return null;
        }
    }

    private String normalizeName(String name) {
        if (name == null) {
            return null;
        }
        return name.trim().replaceAll("\\s+", " ").toUpperCase();
    }

    private List<DuplicateItemGroup> groupByFuzzyName(List<DuplicateItemDto> items) {
        // De-duplicate to one representative per exact normalised name first,
        // so the O(n^2) pass works over distinct names, not raw rows.
        Map<String, List<DuplicateItemDto>> byNormName = new LinkedHashMap<>();
        for (DuplicateItemDto it : items) {
            String n = normalizeName(it.getName());
            if (n == null || n.isEmpty()) {
                continue;
            }
            byNormName.computeIfAbsent(n, k -> new ArrayList<>()).add(it);
        }

        List<String> names = new ArrayList<>(byNormName.keySet());
        int n = names.size();

        // Union-Find: every name starts as its own component.
        int[] parent = new int[n];
        for (int i = 0; i < n; i++) {
            parent[i] = i;
        }

        // Add an undirected edge (union) for each pair within the fuzzy distance.
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                int distance = boundedLevenshtein(names.get(i), names.get(j), fuzzyMaxDistance);
                if (distance >= 1 && distance <= fuzzyMaxDistance) {
                    union(parent, i, j);
                }
            }
        }

        // Collect members per connected component, preserving first-seen order.
        Map<Integer, List<DuplicateItemDto>> components = new LinkedHashMap<>();
        Map<Integer, String> componentKey = new LinkedHashMap<>();
        Map<Integer, Integer> distinctNameCount = new LinkedHashMap<>();
        for (int i = 0; i < n; i++) {
            int root = find(parent, i);
            components.computeIfAbsent(root, k -> new ArrayList<>()).addAll(byNormName.get(names.get(i)));
            componentKey.putIfAbsent(root, names.get(i));
            distinctNameCount.merge(root, 1, Integer::sum);
        }

        List<DuplicateItemGroup> groups = new ArrayList<>();
        for (Map.Entry<Integer, List<DuplicateItemDto>> e : components.entrySet()) {
            // Only report components that fuzzy-linked at least two DISTINCT
            // normalised names. A component of a single name (even with several
            // items) is an exact-name duplicate already covered by the Same Name
            // pass, so we skip it here to avoid redundant groups.
            if (distinctNameCount.getOrDefault(e.getKey(), 0) > 1) {
                groups.add(new DuplicateItemGroup(
                        DuplicateItemGroup.MatchType.FUZZY_NAME, componentKey.get(e.getKey()), e.getValue()));
            }
        }
        return groups;
    }

    private int find(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]]; // path halving
            x = parent[x];
        }
        return x;
    }

    private void union(int[] parent, int a, int b) {
        int ra = find(parent, a);
        int rb = find(parent, b);
        if (ra != rb) {
            parent[ra] = rb;
        }
    }

    private int boundedLevenshtein(String a, String b, int max) {
        if (a == null) {
            a = "";
        }
        if (b == null) {
            b = "";
        }
        int la = a.length();
        int lb = b.length();
        if (Math.abs(la - lb) > max) {
            return max + 1;
        }

        int[] prev = new int[lb + 1];
        int[] curr = new int[lb + 1];
        for (int j = 0; j <= lb; j++) {
            prev[j] = j;
        }

        for (int i = 1; i <= la; i++) {
            curr[0] = i;
            int rowMin = curr[0];
            char ca = a.charAt(i - 1);
            for (int j = 1; j <= lb; j++) {
                int cost = (ca == b.charAt(j - 1)) ? 0 : 1;
                curr[j] = Math.min(Math.min(prev[j] + 1, curr[j - 1] + 1), prev[j - 1] + cost);
                if (curr[j] < rowMin) {
                    rowMin = curr[j];
                }
            }
            if (rowMin > max) {
                return max + 1;
            }
            int[] tmp = prev;
            prev = curr;
            curr = tmp;
        }
        return prev[lb];
    }

    public int getTotalDuplicateGroups() {
        return duplicateGroups != null ? duplicateGroups.size() : 0;
    }

    public boolean isDetectByCode() {
        return detectByCode;
    }

    public void setDetectByCode(boolean detectByCode) {
        this.detectByCode = detectByCode;
    }

    public boolean isDetectByBarcode() {
        return detectByBarcode;
    }

    public void setDetectByBarcode(boolean detectByBarcode) {
        this.detectByBarcode = detectByBarcode;
    }

    public boolean isDetectByName() {
        return detectByName;
    }

    public void setDetectByName(boolean detectByName) {
        this.detectByName = detectByName;
    }

    public boolean isDetectByFuzzyName() {
        return detectByFuzzyName;
    }

    public void setDetectByFuzzyName(boolean detectByFuzzyName) {
        this.detectByFuzzyName = detectByFuzzyName;
    }

    public int getFuzzyMaxDistance() {
        return fuzzyMaxDistance;
    }

    public void setFuzzyMaxDistance(int fuzzyMaxDistance) {
        this.fuzzyMaxDistance = fuzzyMaxDistance;
    }

    public List<DuplicateItemGroup> getDuplicateGroups() {
        return duplicateGroups;
    }

    public boolean isSearched() {
        return searched;
    }
}
