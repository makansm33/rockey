namespace peonzClaw {

    const SERVO_PIN = AnalogPin.P14

    /**
     * Move claw servo to a specific angle.
     */
    //% block="move claw to %angle °"
    //% angle.min=0 angle.max=180
    //% angle.defl=90
    export function moveClaw(angle: number): void {
        pins.servoWritePin(SERVO_PIN, angle)
    }


    /**
     * Open claw.
     */
    //% block="open claw"
    export function openClaw(): void {
        pins.servoWritePin(SERVO_PIN, 0)
    }


    /**
     * Close claw.
     */
    //% block="close claw"
    export function closeClaw(): void {
        pins.servoWritePin(SERVO_PIN, 180)
    }

}
