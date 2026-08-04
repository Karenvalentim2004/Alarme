import { StyleSheet } from "react-native";
import { colors } from "@/theme/colors";

export const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        backgroundColor: colors.white,
        paddingHorizontal: 24,
        paddingVertical: 40,
        gap: 30,
        justifyContent: "center",
    },

    nowCard: {
        borderWidth: 2,
        borderColor: colors.purple[500],
        backgroundColor: colors.purple[100],
        borderRadius: 16,
        paddingVertical: 15,
        alignItems: "center",
    },

    nowText: {
        fontSize: 24,
        fontWeight: "700",
        color: colors.purple[700],
    },

    center: {
        alignItems: "center",
    },

    timeButton: {
        paddingVertical: 8,
        paddingHorizontal: 20,
        borderRadius: 12,
    },

    time: {
        fontSize: 56,
        fontWeight: "bold",
        color: colors.pink[500],
        textAlign: "center",
    },

    subtitle: {
        marginTop: 8,
        fontSize: 18,
        color: "#666",
        textAlign: "center",
    },

    listaTitulo: {
        marginTop: 10,
        fontSize: 22,
        fontWeight: "700",
        color: colors.purple[700],
    },

    empty: {
        textAlign: "center",
        color: "#777",
        fontSize: 16,
        marginTop: 10,
    },

    item: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderBottomColor: "#E5E5E5",
    },

    itemHora: {
        fontSize: 18,
        fontWeight: "600",
        color: colors.black,
    },

    remover: {
        color: colors.pink[500],
        fontSize: 16,
        fontWeight: "700",
    },
});