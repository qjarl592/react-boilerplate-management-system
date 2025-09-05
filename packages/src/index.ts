import chalk from "chalk";
import { Command } from "commander";

async function main() {
  const program = new Command()
    .name("my-common-comp")
    .description("CLI tool for installing common components and hooks")
    .version("0.1.0", "-v, --version", "display version number");

  // 버전 명령어를 따로 추가 (더 명확한 출력을 위해)
  program
    .command("version")
    .description("show version information")
    .action(() => {
      console.log(
        `${chalk.bold("my-common-comp")} ${chalk.green(`v${"0.1.0"}`)}`
      );
      console.log(
        `${chalk.gray("A CLI tool for installing common components and hooks")}`
      );
    });

  // 기본 도움말 커스터마이징
  program.on("--help", () => {
    console.log("");
    console.log("Examples:");
    console.log("  $ my-common-comp version");
    console.log("  $ my-common-comp --version");
  });

  await program.parseAsync();
}

main().catch((error) => {
  console.error(chalk.red("Error:"), error.message);
  process.exit(1);
});
