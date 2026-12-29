import { Switch } from "react-native";

export default function GSwitch({
  onToggle,
  value,
  tag,
}: {
  onToggle: () => void;
  value: "light" | "dark";
  tag: string;
}) {
  //   const [isEnabled, setIsEnabled] = useState(false);
  return (
    <Switch
      value={value === "dark" ? false : true}
      onValueChange={onToggle}
      trackColor={{ false: "white", true: "white" }}
      thumbColor={value === "light" ? "green" : "blue"}
      accessibilityLabel={tag}
    />
  );
}
